import { GetMemoResponse } from '../apis/type';
import { MemoType } from '../types/memo-type';

export const EMPTY_MEMO: MemoType = {
  memoId: null,
  title: '',
  content: '',
  images: [],
  files: [],
  tagList: [],
  createdAt: '',
  updatedAt: '',
  isAiGenerated: false,
  sourceMemoTitleList: [],
};

/**
 * 서버가 주는 첨부는 모두 저장된 상태라, 화면이 쓰는 도메인 모양으로 상태를 붙임.
 */
export const toMemoDetail = (response: GetMemoResponse): MemoType => {
  const memoDetail = response.data;

  if (memoDetail === undefined) {
    throw new Error();
  }

  return {
    ...memoDetail,
    tagList: memoDetail.tagList.filter((tag) => tag.type === 'NORMAL'),
    images: memoDetail.images.map((image) => ({ ...image, status: 'saved' })),
    files: memoDetail.files.map((file) => ({ ...file, status: 'saved' })),
  };
};
