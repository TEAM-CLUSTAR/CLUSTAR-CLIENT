export const AI_REVIEW_END_POINT = {
  ACTIVE: 'api/v1/ai/reviews/active',
  START: 'api/v1/ai/reviews',
  RERUN: (reviewId: number) => `api/v1/ai/reviews/${reviewId}/rerun`,
  END: (reviewId: number) => `api/v1/ai/reviews/${reviewId}/end`,
  ANSWER: (reviewId: number, findingId: number) =>
    `api/v1/ai/reviews/${reviewId}/findings/${findingId}/answers`,
  REFINE: (reviewId: number, findingId: number) =>
    `api/v1/ai/reviews/${reviewId}/findings/${findingId}/refine`,
  APPLY: (reviewId: number, findingId: number) =>
    `api/v1/ai/reviews/${reviewId}/findings/${findingId}/apply`,
};
