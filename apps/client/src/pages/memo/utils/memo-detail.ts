import { GetMemoResponse } from '../apis/type';
import { MemoTag, MemoType } from '../types/memo-type';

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

type MemoTagResponse = NonNullable<GetMemoResponse['data']>['tagList'][number];

const isNormalTag = (tag: MemoTagResponse): tag is MemoTag =>
  tag.type === 'NORMAL' && tag.tagId !== null;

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
    tagList: memoDetail.tagList.filter(isNormalTag),
    images: memoDetail.images.map((image) => ({
      ...image,
      status: 'saved',
      clientId: `image-${image.imageId}`,
    })),
    files: memoDetail.files.map((file) => ({
      ...file,
      status: 'saved',
      clientId: `file-${file.fileId}`,
    })),
  };
};
