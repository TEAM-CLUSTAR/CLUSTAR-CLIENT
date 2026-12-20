import { mutationOptions, queryOptions } from '@tanstack/react-query';

import { api } from '@shared/apis/instance';

import { AI_REVIEW_END_POINT } from './end-point';
import { AI_REVIEW_KEY } from './query-key';
import {
  AnswerRequestBody,
  AnswerResponse,
  ApplyRequestBody,
  ApplyResponse,
  EndReviewResponse,
  GetActiveReviewResponse,
  RefineResponse,
  RerunReviewResponse,
  StartReviewRequestBody,
  StartReviewResponse,
} from './type';

interface FindingParams {
  reviewId: number;
  findingId: number;
}

interface AnswerParams extends FindingParams {
  body: AnswerRequestBody;
}

interface ApplyParams extends FindingParams {
  body: ApplyRequestBody;
}

/**
 * 현재 검토 조회
 * @param memoId - 조회할 메모 ID
 * @returns 현재 문서 버전과 진행 중인 검토
 */
const getActiveReview = async (
  memoId: number,
): Promise<GetActiveReviewResponse> => {
  const response = await api.get<GetActiveReviewResponse>(
    AI_REVIEW_END_POINT.ACTIVE,
    { params: { memoId } },
  );
  return response.data;
};

/**
 * 검토 시작
 * @param body - 검토할 메모 ID
 * @returns 검토 ID, 문서 버전, 빈틈 목록
 */
const startReview = async (
  body: StartReviewRequestBody,
): Promise<StartReviewResponse> => {
  const response = await api.post<StartReviewResponse>(
    AI_REVIEW_END_POINT.START,
    body,
  );
  return response.data;
};

/**
 * 다시 검토
 * @param reviewId - 진행 중인 검토 ID
 * @returns 새로 발급된 검토 ID, 문서 버전, 빈틈 목록
 */
const rerunReview = async (reviewId: number): Promise<RerunReviewResponse> => {
  const response = await api.post<RerunReviewResponse>(
    AI_REVIEW_END_POINT.RERUN(reviewId),
  );
  return response.data;
};

/**
 * 검토 종료
 * @param reviewId - 종료할 검토 ID
 * @returns 메모 ID와 현재 문서 버전
 */
const endReview = async (reviewId: number): Promise<EndReviewResponse> => {
  const response = await api.post<EndReviewResponse>(
    AI_REVIEW_END_POINT.END(reviewId),
  );
  return response.data;
};

/**
 * 답 보내기
 * @param body - 사용자의 답
 * @returns 저장된 답과 AI 후속 질문
 */
const postAnswer = async ({
  reviewId,
  findingId,
  body,
}: AnswerParams): Promise<AnswerResponse> => {
  const response = await api.post<AnswerResponse>(
    AI_REVIEW_END_POINT.ANSWER(reviewId, findingId),
    body,
  );
  return response.data;
};

/**
 * 문장 다듬기
 * @returns AI가 다듬은 문장과 답 원문
 */
const refineFinding = async ({
  reviewId,
  findingId,
}: FindingParams): Promise<RefineResponse> => {
  const response = await api.post<RefineResponse>(
    AI_REVIEW_END_POINT.REFINE(reviewId, findingId),
  );
  return response.data;
};

/**
 * 문서에 반영
 * @param body - 반영 방식과 넣을 문장
 * @returns 반영 후 본문 전체와 반영된 빈틈
 */
const applyFinding = async ({
  reviewId,
  findingId,
  body,
}: ApplyParams): Promise<ApplyResponse> => {
  const response = await api.post<ApplyResponse>(
    AI_REVIEW_END_POINT.APPLY(reviewId, findingId),
    body,
  );
  return response.data;
};

export const AI_REVIEW_QUERY_OPTION = {
  ACTIVE: (memoId: number) =>
    queryOptions({
      queryKey: AI_REVIEW_KEY.ACTIVE(memoId),
      queryFn: () => getActiveReview(memoId),
      throwOnError: false,
    }),

  START: (memoId: number) =>
    mutationOptions({
      mutationKey: AI_REVIEW_KEY.START(memoId),
      mutationFn: startReview,
    }),

  RERUN: () =>
    mutationOptions({
      mutationKey: AI_REVIEW_KEY.RERUN(),
      mutationFn: rerunReview,
    }),

  END: () =>
    mutationOptions({
      mutationKey: AI_REVIEW_KEY.END(),
      mutationFn: endReview,
    }),

  ANSWER: () =>
    mutationOptions({
      mutationKey: AI_REVIEW_KEY.ANSWER(),
      mutationFn: postAnswer,
    }),

  REFINE: () =>
    mutationOptions({
      mutationKey: AI_REVIEW_KEY.REFINE(),
      mutationFn: refineFinding,
    }),

  APPLY: () =>
    mutationOptions({
      mutationKey: AI_REVIEW_KEY.APPLY(),
      mutationFn: applyFinding,
    }),
};
