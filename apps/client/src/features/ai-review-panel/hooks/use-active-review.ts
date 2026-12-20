import {
  useIsMutating,
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query';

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

  const getReviewStatus = (): ReviewStatus => {
    if (isReviewing) return 'reviewing';
    if (review) return 'completed';
    return isStartFailed ? 'failed' : 'idle';
  };

  const requestReview = () => {
    if (memoId === null || review || isReviewing) return;

    startReview({ memoId });
  };

  return {
    review,
    reviewStatus: getReviewStatus(),
    requestReview,
    updateFinding,
  };
};
