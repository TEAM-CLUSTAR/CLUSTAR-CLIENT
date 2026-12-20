import { components, paths } from '@shared/types/schema';

/**
 * @description 현재 검토 조회 응답
 */
export type GetActiveReviewResponse =
  paths['/api/v1/ai/reviews/active']['get']['responses']['200']['content']['*/*'];

/**
 * @description 검토 시작 요청 바디
 */
export type StartReviewRequestBody =
  paths['/api/v1/ai/reviews']['post']['requestBody']['content']['application/json'];

/**
 * @description 검토 시작 응답
 */
export type StartReviewResponse =
  paths['/api/v1/ai/reviews']['post']['responses']['200']['content']['*/*'];

/**
 * @description 다시 검토 응답
 */
export type RerunReviewResponse =
  paths['/api/v1/ai/reviews/{reviewId}/rerun']['post']['responses']['200']['content']['*/*'];

/**
 * @description 검토 종료 응답
 */
export type EndReviewResponse =
  paths['/api/v1/ai/reviews/{reviewId}/end']['post']['responses']['200']['content']['*/*'];

/**
 * @description 답 보내기 요청 바디
 */
export type AnswerRequestBody =
  paths['/api/v1/ai/reviews/{reviewId}/findings/{findingId}/answers']['post']['requestBody']['content']['application/json'];

/**
 * @description 답 보내기 응답
 */
export type AnswerResponse =
  paths['/api/v1/ai/reviews/{reviewId}/findings/{findingId}/answers']['post']['responses']['200']['content']['*/*'];

/**
 * @description 문장 다듬기 응답
 */
export type RefineResponse =
  paths['/api/v1/ai/reviews/{reviewId}/findings/{findingId}/refine']['post']['responses']['200']['content']['*/*'];

/**
 * @description 문서에 반영 요청 바디
 */
export type ApplyRequestBody =
  paths['/api/v1/ai/reviews/{reviewId}/findings/{findingId}/apply']['post']['requestBody']['content']['application/json'];

/**
 * @description 문서에 반영 응답
 */
export type ApplyResponse =
  paths['/api/v1/ai/reviews/{reviewId}/findings/{findingId}/apply']['post']['responses']['200']['content']['*/*'];

/**
 * @description 빈틈 하나의 데이터
 */
export type FindingResponse = components['schemas']['FindingResponse'];
