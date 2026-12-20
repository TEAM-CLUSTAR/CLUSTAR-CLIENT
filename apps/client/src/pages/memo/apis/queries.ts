import { mutationOptions, queryOptions } from '@tanstack/react-query';
import axios from 'axios';

import { api } from '@shared/apis/instance';

import { MEMO_END_POIINT } from './end-point';
import { MEMO_KEY } from './query-key';
import {
  DeleteMemoResponse,
  GetMemoResponse,
  PatchMemoRequestBody,
  PatchMemoResponse,
  PostMemoRequestBody,
  PostMemoResponse,
  PostPresignedUrlsRequestBody,
  PostPresignedUrlsResponse,
} from './type';

interface PatchMemoParams {
  memoId: number;
  body: PatchMemoRequestBody;
}

export const MEMO_QUERY_OPTION = {
  GET: (memoId: number) =>
    queryOptions({
      queryKey: MEMO_KEY.GET(memoId),
      queryFn: () => getMemo(memoId),
    }),

  POST: () =>
    mutationOptions({
      mutationKey: MEMO_KEY.POST(),
      mutationFn: postMemo,
    }),

  PATCH: () =>
    mutationOptions({
      mutationKey: MEMO_KEY.PATCH(),
      mutationFn: ({ memoId, body }: PatchMemoParams) =>
        patchMemo(memoId, body),
    }),

  DELETE: () =>
    mutationOptions({
      mutationKey: MEMO_KEY.DELETE(),
      mutationFn: deleteMemo,
    }),

  IMAGE_URL: () =>
    mutationOptions({
      mutationKey: MEMO_KEY.PRESIGNED_URLS(),
      mutationFn: issuePresignedUrls,
    }),
};

// ==========================================================================
// ==========================================================================

/**
 * 상세 메모 정보 조회
 * @param memoId - 조회할 메모 ID
 * @returns 상세 메모 정보
 */
const getMemo = async (memoId: number): Promise<GetMemoResponse> => {
  const response = await api.get<GetMemoResponse>(MEMO_END_POIINT.GET(memoId));
  return response.data;
};

/**
 * 새 메모 작성
 * @param body - 메모 작성 요청 데이터
 * @returns 생성된 메모의 memoId, createdAt, updatedAt
 */
export const postMemo = async (
  body: PostMemoRequestBody,
): Promise<PostMemoResponse> => {
  const response = await api.post<PostMemoResponse>(MEMO_END_POIINT.POST, body);
  return response.data;
};

/**
 * 메모 수정
 * @param memoId - 수정할 메모 ID
 * @param body - 메모 수정 요청 데이터
 * @returns 수정된 메모의 memoId, createdAt, updatedAt
 */
const patchMemo = async (
  memoId: number,
  body: PatchMemoRequestBody,
): Promise<PatchMemoResponse> => {
  const response = await api.patch<PatchMemoResponse>(
    MEMO_END_POIINT.PATCH(memoId),
    body,
  );

  return response.data;
};

/**
 * 메모 삭제
 * @param memoId - 삭제할 메모 ID
 * @returns 메모 삭제 응답 데이터
 */
const deleteMemo = async (memoId: number): Promise<DeleteMemoResponse> => {
  const response = await api.delete<DeleteMemoResponse>(
    MEMO_END_POIINT.DELETE(memoId),
  );
  return response.data;
};

/**
 * 이미지·파일 업로드용 presigned URL 발급
 * @param body - 업로드할 이미지/파일의 확장자·크기·정렬 순서
 * @returns 업로드할 presigned URL과 저장 시 함께 보낼 s3Key
 */
const issuePresignedUrls = async (
  body: PostPresignedUrlsRequestBody,
): Promise<PostPresignedUrlsResponse> => {
  const response = await api.post<PostPresignedUrlsResponse>(
    MEMO_END_POIINT.PRESIGNED_URLS,
    body,
  );
  return response.data;
};

/**
 * S3에 파일 업로드
 */
export const uploadToS3 = async (
  presignedUrl: string,
  contentType: string,
  file: File,
  options?: {
    onProgress?: (progress: number) => void;
    signal?: AbortSignal;
  },
) => {
  await axios.put(presignedUrl, file, {
    headers: { 'Content-Type': contentType },
    signal: options?.signal,
    onUploadProgress: ({ loaded, total }) => {
      if (!total) {
        return;
      }

      options?.onProgress?.(Math.round((loaded / total) * 100));
    },
  });
};
