import {
  useIsMutating,
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query';

import { toast } from '@cds/ui';

import { AI_REVIEW_QUERY_OPTION } from '../apis/queries';
import { AI_REVIEW_KEY } from '../apis/query-key';
import type { FindingResponse } from '../apis/type';
import type { ReviewStatus } from '../types/ai-review-panel.types';

interface UseActiveReviewParams {
  memoId: number | null;
  flushSave: () => Promise<void>;
}

export const useActiveReview = ({
  memoId,
  flushSave,
}: UseActiveReviewParams) => {
  const queryClient = useQueryClient();
  const activeReviewOption = AI_REVIEW_QUERY_OPTION.ACTIVE(memoId ?? 0);
  const { data } = useQuery({
    ...activeReviewOption,
    enabled: memoId !== null,
  });
  const review = data?.data?.review;

  const updateFinding = (
    findingId: number,
    update: (finding: FindingResponse) => FindingResponse,
  ) =>
    queryClient.setQueryData(activeReviewOption.queryKey, (prev) => {
      if (!prev?.data?.review) return prev;

      return {
        ...prev,
        data: {
          ...prev.data,
          review: {
            ...prev.data.review,
            findings: prev.data.review.findings.map((finding) =>
              finding.findingId === findingId ? update(finding) : finding,
            ),
          },
        },
      };
    });

  const isReviewing =
    useIsMutating({ mutationKey: AI_REVIEW_KEY.START(memoId ?? 0) }) > 0;

  const { mutate: startReview, isError: isStartFailed } = useMutation({
    ...AI_REVIEW_QUERY_OPTION.START(memoId ?? 0),
    onMutate: flushSave,
    onSuccess: async ({ code, msg, data: newReview }) => {
      if (memoId === null || !newReview) return;

      await queryClient.cancelQueries({
        queryKey: activeReviewOption.queryKey,
      });
      queryClient.setQueryData(activeReviewOption.queryKey, {
        code,
        msg,
        data: {
          memoId,
          currentVersion: newReview.version,
          review: newReview,
        },
      });
    },
  });

  const {
    mutate: finishReview,
    isPending: isEnding,
    isSuccess: isEnded,
    reset: dismissEnded,
  } = useMutation({
    ...AI_REVIEW_QUERY_OPTION.END(),
    onSuccess: () =>
      queryClient.setQueryData(
        activeReviewOption.queryKey,
        (prev) =>
          prev?.data && { ...prev, data: { ...prev.data, review: undefined } },
      ),
    onError: () => {
      toast.error('검토를 종료하지 못했어요. 다시 시도해 주세요.');
      queryClient.invalidateQueries({ queryKey: activeReviewOption.queryKey });
    },
  });

  const getReviewStatus = (): ReviewStatus => {
    if (isReviewing) return 'reviewing';
    if (review) return 'completed';
    if (isEnded) return 'ended';
    return isStartFailed ? 'failed' : 'idle';
  };

  const requestReview = () => {
    if (memoId === null || review || isReviewing) return;

    dismissEnded();
    startReview({ memoId });
  };

  const endReview = () => {
    if (!review || isEnding) return;

    finishReview(review.reviewId);
  };

  return {
    review,
    reviewStatus: getReviewStatus(),
    requestReview,
    endReview,
    dismissEnded,
    updateFinding,
  };
};
