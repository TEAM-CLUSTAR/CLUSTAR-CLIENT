import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';

import { toast } from '@cds/ui';

import { AI_REVIEW_QUERY_OPTION } from '../apis/queries';
import type { GapProgress } from '../types/ai-review-panel.types';
import { toGap } from '../utils/to-gap';
import { useActiveReview } from './use-active-review';

interface UseAiReviewParams {
  memoId: number | null;
  flushSave: () => Promise<void>;
  onInserted: (content: string) => void;
}

export const useAiReview = ({
  memoId,
  flushSave,
  onInserted,
}: UseAiReviewParams) => {
  const {
    review,
    reviewStatus,
    requestReview,
    endReview,
    dismissEnded,
    updateFinding,
  } = useActiveReview({ memoId, flushSave });
  const [progressById, setProgressById] = useState<
    Record<number, GapProgress | undefined>
  >({});

  const setProgress = (findingId: number, progress?: GapProgress) =>
    setProgressById((prev) => ({ ...prev, [findingId]: progress }));

  const { mutateAsync: postAnswer } = useMutation({
    ...AI_REVIEW_QUERY_OPTION.ANSWER(),
    onMutate: ({ findingId, body }) =>
      setProgress(findingId, { status: 'reading', answer: body.content }),
    onSuccess: ({ data: result }, { findingId }) => {
      if (result) {
        updateFinding(findingId, (finding) => ({
          ...finding,
          status: result.status,
          messages: [
            ...finding.messages,
            result.answer,
            ...(result.aiMessage ? [result.aiMessage] : []),
          ],
        }));
      }
      setProgress(findingId);
    },
    onError: (_, { findingId }) => {
      setProgress(findingId);
      toast.error('보내지 못했어요. 다시 보내 주세요.');
    },
  });

  const { mutate: refineFinding } = useMutation({
    ...AI_REVIEW_QUERY_OPTION.REFINE(),
    onMutate: ({ findingId }) => setProgress(findingId, { status: 'refining' }),
    onSuccess: ({ data: result }, { findingId }) =>
      setProgressById((prev) =>
        prev[findingId]?.status === 'refining'
          ? {
              ...prev,
              [findingId]: result
                ? {
                    status: 'previewing',
                    refinedText: result.refinedText,
                    rawText: result.rawText,
                  }
                : { status: 'refineFailed' },
            }
          : prev,
      ),
    onError: (_, { findingId }) =>
      setProgressById((prev) =>
        prev[findingId]?.status === 'refining'
          ? { ...prev, [findingId]: { status: 'refineFailed' } }
          : prev,
      ),
  });

  const { mutate: applyFinding, isPending: isInserting } = useMutation({
    ...AI_REVIEW_QUERY_OPTION.APPLY(),
    onMutate: flushSave,
    onSuccess: ({ data: result }, { findingId }) => {
      if (result) {
        onInserted(result.content);
        updateFinding(findingId, (finding) => ({
          ...finding,
          status: 'APPLIED',
          appliedText: result.finding.appliedText,
        }));
      }
      setProgress(findingId);
    },
    onError: (_, { findingId }) =>
      setProgressById((prev) => {
        const progress = prev[findingId];

        return progress?.refinedText !== undefined
          ? { ...prev, [findingId]: { ...progress, status: 'insertFailed' } }
          : prev;
      }),
  });

  const submitAnswer = async (findingId: number, content: string) => {
    if (!review) return;

    await postAnswer({
      reviewId: review.reviewId,
      findingId,
      body: { content },
    });
  };

  const reflect = (findingId: number) => {
    if (!review) return;

    refineFinding({ reviewId: review.reviewId, findingId });
  };

  const insert = (findingId: number) => {
    const progress = progressById[findingId];
    if (!review || isInserting || !progress?.refinedText?.trim()) {
      return;
    }

    applyFinding({
      reviewId: review.reviewId,
      findingId,
      body: { type: 'REFINED', text: progress.refinedText },
    });
  };

  const closePreview = (findingId: number) => {
    const status = progressById[findingId]?.status;
    if (
      !isInserting &&
      (status === 'refining' ||
        status === 'previewing' ||
        status === 'insertFailed')
    ) {
      setProgress(findingId);
    }
  };

  const changeRefinedText = (findingId: number, refinedText: string) =>
    setProgressById((prev) => {
      const progress = prev[findingId];

      return progress?.refinedText !== undefined
        ? { ...prev, [findingId]: { ...progress, refinedText } }
        : prev;
    });

  return {
    reviewId: review?.reviewId,
    reviewStatus,
    requestReview,
    endReview,
    dismissEnded,
    gaps: (review?.findings ?? []).map((finding) =>
      toGap(finding, progressById[finding.findingId]),
    ),
    submitAnswer,
    reflect,
    closePreview,
    changeRefinedText,
    insert,
  };
};
