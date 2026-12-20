export const AI_REVIEW_KEY = {
  ALL: ['ai-review'],
  ACTIVE: (memoId: number) => [...AI_REVIEW_KEY.ALL, 'active', memoId],
  START: () => [...AI_REVIEW_KEY.ALL, 'start'],
  RERUN: () => [...AI_REVIEW_KEY.ALL, 'rerun'],
  END: () => [...AI_REVIEW_KEY.ALL, 'end'],
  ANSWER: () => [...AI_REVIEW_KEY.ALL, 'answer'],
  REFINE: () => [...AI_REVIEW_KEY.ALL, 'refine'],
  APPLY: () => [...AI_REVIEW_KEY.ALL, 'apply'],
};
