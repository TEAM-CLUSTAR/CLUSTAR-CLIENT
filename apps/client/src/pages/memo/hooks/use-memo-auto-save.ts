import { useEffect, useRef, useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';

import { MemoType } from '@pages/memo/types/memo-type';
import { MEMOS_KEY } from '@pages/memos/apis/query-key';

import { MEMO_QUERY_OPTION } from '../apis/queries';
import { MEMO_KEY } from '../apis/query-key';
import {
  GetMemoResponse,
  PatchMemoRequestBody,
  PostMemoRequestBody,
} from '../apis/type';

const AUTO_SAVE_DELAY_MS = 1000;

const AUTO_SAVE_SCOPE = { id: 'memo-auto-save' };

const EMPTY_MEMO: MemoType = {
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

interface UseMemoAutoSaveParams {
  /** 아직 서버에 만들어지지 않은 새 메모면 null */
  memoId: number | null;
  savedMemo: MemoType | undefined;
}

type SaveResult = {
  savedMemoId: number;
  savedAttachments: Pick<MemoType, 'images' | 'files'> | null;
};

const toMemoBody = (memo: MemoType) => ({
  title: memo.title,
  content: memo.content,
  tagNames: memo.tagList.map((tag) => tag.name),
});

/** 제목·본문·태그·첨부가 모두 비어 있으면(placeholder만 보이는 상태) 새 메모를 만들지 않음 */
const hasContent = (memo: MemoType) =>
  memo.title !== '' ||
  memo.content !== '' ||
  memo.tagList.length > 0 ||
  memo.images.length > 0 ||
  memo.files.length > 0;

/** 새 메모의 첨부는 모두 방금 올린 것이라 s3Key로만 보냄 */
const toCreateRequest = (memo: MemoType): PostMemoRequestBody => ({
  ...toMemoBody(memo),
  images: memo.images.flatMap((image, index) =>
    image.status === 'uploaded'
      ? [{ s3Key: image.s3Key, imageName: image.imageName, priority: index }]
      : [],
  ),
  files: memo.files.flatMap((file, index) =>
    file.status === 'uploaded'
      ? [{ s3Key: file.s3Key, fileName: file.fileName, priority: index }]
      : [],
  ),
});

/**
 * 이미 저장된 첨부는 id만 보내 유지하고, 새로 올린 첨부는 s3Key와 원본 파일명만 보냄.
 */
const toUpdateRequest = (memo: MemoType): PatchMemoRequestBody => ({
  ...toMemoBody(memo),
  images: memo.images.map((image, index) =>
    image.status === 'saved'
      ? { imageId: image.imageId, priority: index }
      : { s3Key: image.s3Key, imageName: image.imageName, priority: index },
  ),
  files: memo.files.map((file, index) =>
    file.status === 'saved'
      ? { fileId: file.fileId, priority: index }
      : { s3Key: file.s3Key, fileName: file.fileName, priority: index },
  ),
});

/** 아직 저장된 적 없는 첨부가 있으면, 저장 후에 서버가 준 id로 바꿈 */
const hasUploadedAttachment = (memo: MemoType) =>
  memo.images.some((image) => image.status === 'uploaded') ||
  memo.files.some((file) => file.status === 'uploaded');

/**
 * 서버가 주는 첨부는 모두 저장된 상태라, 화면이 쓰는 도메인 모양으로 상태를 붙임.
 */
const toMemoDetail = (response: GetMemoResponse): MemoType => {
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

const readSavedMemo = <TSavedMemo>(response: { data?: TSavedMemo }) => {
  if (response.data === undefined) {
    throw new Error('메모 저장 응답에 data가 없어요.');
  }

  return response.data;
};

export const useMemoAutoSave = ({
  memoId,
  savedMemo,
}: UseMemoAutoSaveParams) => {
  const queryClient = useQueryClient();
  const postMemo = useMutation(MEMO_QUERY_OPTION.POST());
  const patchMemo = useMutation(MEMO_QUERY_OPTION.PATCH());

  const [draft, setDraft] = useState<MemoType | null>(null);
  const [savedMemoId, setSavedMemoId] = useState(memoId);
  // 저장은 한 줄로 차례대로 실행되므로, 실행 시점에 이 값을 읽으면 새 메모를 두 번 만들지 않음
  const savedMemoIdRef = useRef(memoId);
  const saveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pendingSaveRef = useRef<(() => void) | null>(null);

  /**
   * 저장 직후 상세를 다시 받아 저장된 첨부로 변경
   */
  const readSavedAttachments = async (
    memoToSave: MemoType,
    targetMemoId: number,
  ) => {
    if (!hasUploadedAttachment(memoToSave)) {
      return null;
    }

    const savedDetail = toMemoDetail(
      await queryClient.fetchQuery({
        ...MEMO_QUERY_OPTION.GET(targetMemoId),
        staleTime: 0,
      }),
    );

    return { images: savedDetail.images, files: savedDetail.files };
  };

  const createMemo = async (memoToSave: MemoType) => {
    const createdMemo = readSavedMemo(
      await postMemo.mutateAsync(toCreateRequest(memoToSave)),
    );
    savedMemoIdRef.current = createdMemo.memoId;

    return createdMemo.memoId;
  };

  const updateMemo = async (memoToSave: MemoType, targetMemoId: number) => {
    readSavedMemo(
      await patchMemo.mutateAsync({
        memoId: targetMemoId,
        body: toUpdateRequest(memoToSave),
      }),
    );

    return targetMemoId;
  };

  const saveMemo = useMutation({
    scope: AUTO_SAVE_SCOPE,
    mutationFn: async (memoToSave: MemoType): Promise<SaveResult | null> => {
      const existingMemoId = savedMemoIdRef.current;

      if (existingMemoId === null && !hasContent(memoToSave)) {
        return null;
      }

      const targetMemoId =
        existingMemoId === null
          ? await createMemo(memoToSave)
          : await updateMemo(memoToSave, existingMemoId);

      return {
        savedMemoId: targetMemoId,
        savedAttachments: await readSavedAttachments(memoToSave, targetMemoId),
      };
    },
    onSuccess: (result) => {
      if (result === null) {
        return;
      }

      setSavedMemoId(result.savedMemoId);

      if (result.savedAttachments !== null) {
        setDraft((previousDraft) =>
          previousDraft === null
            ? previousDraft
            : { ...previousDraft, ...result.savedAttachments },
        );
      }

      queryClient.invalidateQueries({
        queryKey: MEMOS_KEY.ALL,
        refetchType: 'none',
      });
      queryClient.invalidateQueries({
        queryKey: MEMO_KEY.GET(result.savedMemoId),
      });
    },
  });

  const memo = draft ?? savedMemo ?? EMPTY_MEMO;

  const scheduleAutoSave = (nextMemo: MemoType) => {
    if (saveTimerRef.current !== null) {
      clearTimeout(saveTimerRef.current);
    }

    const runScheduledSave = () => {
      saveTimerRef.current = null;
      pendingSaveRef.current = null;
      saveMemo.mutate(nextMemo);
    };

    pendingSaveRef.current = runScheduledSave;
    saveTimerRef.current = setTimeout(runScheduledSave, AUTO_SAVE_DELAY_MS);
  };

  const editMemo = (changes: Partial<MemoType>) => {
    const nextMemo = { ...memo, ...changes };

    setDraft(nextMemo);
    scheduleAutoSave(nextMemo);
  };

  useEffect(() => {
    // 아직 저장되지 않은 입력이 남아 있으면 화면을 떠나기 전에 즉시 저장
    return () => {
      if (saveTimerRef.current !== null) {
        clearTimeout(saveTimerRef.current);
      }

      pendingSaveRef.current?.();
    };
  }, []);

  return {
    memo,
    savedMemoId,
    hasDraft: draft !== null,
    editMemo,
    saveError: saveMemo.error,
  };
};
