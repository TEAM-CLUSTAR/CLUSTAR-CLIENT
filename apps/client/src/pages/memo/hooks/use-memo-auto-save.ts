import { useEffect, useRef, useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';

import { MEMOS_KEY } from '@pages/home/apis/query-key';
import { FileType, ImageType, MemoType } from '@pages/memo/types/memo-type';

import { MEMO_QUERY_OPTION } from '../apis/queries';
import { MEMO_KEY } from '../apis/query-key';
import { PatchMemoRequestBody, PostMemoRequestBody } from '../apis/type';
import { EMPTY_MEMO, toMemoDetail } from '../utils/memo-detail';

const AUTO_SAVE_DELAY_MS = 1000;

const AUTO_SAVE_SCOPE = { id: 'memo-auto-save' };

interface UseMemoAutoSaveParams {
  /** 아직 서버에 만들어지지 않은 새 메모면 null */
  memoId: number | null;
  savedMemo: MemoType | undefined;
}

type ConfirmedAttachments = {
  images: Map<string, ImageType>;
  files: Map<string, FileType>;
};

type SaveResult = {
  savedMemoId: number;
  confirmedAttachments: ConfirmedAttachments | null;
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

const getImageId = (image: ImageType) =>
  image.status === 'saved' ? image.imageId : null;

const getFileId = (file: FileType) =>
  file.status === 'saved' ? file.fileId : null;

const matchConfirmed = <TAttachment extends ImageType | FileType>(
  sent: TAttachment[],
  saved: TAttachment[],
  getId: (attachment: TAttachment) => number | null,
) => {
  const sentIds = new Set(sent.map(getId));
  const created = saved.filter((attachment) => !sentIds.has(getId(attachment)));
  const uploaded = sent.filter(
    (attachment) => attachment.status === 'uploaded',
  );

  if (created.length !== uploaded.length) {
    return new Map<string, TAttachment>();
  }

  return new Map(
    uploaded.map((attachment, index) => [
      attachment.clientId,
      { ...created[index], clientId: attachment.clientId },
    ]),
  );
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
  // 업로드처럼 렌더 이후에 끝나는 변경도 가장 최근 입력 위에 쌓이도록 최신 draft를 함께 들고 있음
  const draftRef = useRef<MemoType | null>(null);
  const [savedMemoId, setSavedMemoId] = useState(memoId);
  // 저장은 한 줄로 차례대로 실행되므로, 실행 시점에 이 값을 읽으면 새 메모를 두 번 만들지 않음
  const savedMemoIdRef = useRef(memoId);
  const saveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pendingSaveRef = useRef<(() => void) | null>(null);

  /**
   * 저장 직후 상세를 다시 받아, 이번에 보낸 업로드 첨부가 어떤 id로 저장됐는지 확인
   */
  const readConfirmedAttachments = async (
    memoToSave: MemoType,
    targetMemoId: number,
  ): Promise<ConfirmedAttachments | null> => {
    if (!hasUploadedAttachment(memoToSave)) {
      return null;
    }

    const savedDetail = toMemoDetail(
      await queryClient.fetchQuery({
        ...MEMO_QUERY_OPTION.GET(targetMemoId),
        staleTime: 0,
      }),
    );

    return {
      images: matchConfirmed(memoToSave.images, savedDetail.images, getImageId),
      files: matchConfirmed(memoToSave.files, savedDetail.files, getFileId),
    };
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

  const refreshSavedMemo = (targetMemoId: number) => {
    queryClient.invalidateQueries({
      queryKey: MEMOS_KEY.ALL,
      refetchType: 'none',
    });
    queryClient.invalidateQueries({
      queryKey: MEMO_KEY.GET(targetMemoId),
    });
  };

  const saveMemo = useMutation({
    scope: AUTO_SAVE_SCOPE,
    mutationFn: async (): Promise<SaveResult | null> => {
      const memoToSave = getLatestMemo();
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
        confirmedAttachments: await readConfirmedAttachments(
          memoToSave,
          targetMemoId,
        ),
      };
    },
    onSuccess: (result) => {
      if (result === null) {
        return;
      }

      setSavedMemoId(result.savedMemoId);

      const latestDraft = draftRef.current;
      const confirmed = result.confirmedAttachments;

      if (confirmed !== null && latestDraft !== null) {
        updateDraft({
          ...latestDraft,
          images: latestDraft.images.map(
            (image) => confirmed.images.get(image.clientId) ?? image,
          ),
          files: latestDraft.files.map(
            (file) => confirmed.files.get(file.clientId) ?? file,
          ),
        });
      }

      refreshSavedMemo(result.savedMemoId);
    },
  });

  const memo = draft ?? savedMemo ?? EMPTY_MEMO;

  const updateDraft = (nextDraft: MemoType) => {
    draftRef.current = nextDraft;
    setDraft(nextDraft);
  };

  const getLatestMemo = () => draftRef.current ?? savedMemo ?? EMPTY_MEMO;

  const scheduleAutoSave = () => {
    if (saveTimerRef.current !== null) {
      clearTimeout(saveTimerRef.current);
    }

    const runScheduledSave = () => {
      saveTimerRef.current = null;
      pendingSaveRef.current = null;
      saveMemo.mutate();
    };

    pendingSaveRef.current = runScheduledSave;
    saveTimerRef.current = setTimeout(runScheduledSave, AUTO_SAVE_DELAY_MS);
  };

  const editMemo = (changes: Partial<MemoType>) => {
    const nextMemo = { ...getLatestMemo(), ...changes };

    updateDraft(nextMemo);

    if (saveMemo.isError) {
      return;
    }

    scheduleAutoSave();
  };

  /** 업로드가 끝난 첨부를 최신 메모의 첨부 뒤에 붙임 */
  const appendAttachments = ({
    images,
    files,
  }: Pick<MemoType, 'images' | 'files'>) => {
    const latestMemo = getLatestMemo();

    editMemo({
      images: [...latestMemo.images, ...images],
      files: [...latestMemo.files, ...files],
    });
  };

  const removeImage = (clientId: string) => {
    editMemo({
      images: getLatestMemo().images.filter(
        (image) => image.clientId !== clientId,
      ),
    });
  };

  const removeFile = (clientId: string) => {
    editMemo({
      files: getLatestMemo().files.filter((file) => file.clientId !== clientId),
    });
  };

  const retrySave = () => {
    saveMemo.mutate();
  };

  const applySavedContent = (content: string) => {
    updateDraft({ ...getLatestMemo(), content });

    if (savedMemoId !== null) {
      refreshSavedMemo(savedMemoId);
    }
  };

  const flushSave = async () => {
    const hasUnsavedChanges =
      saveTimerRef.current !== null || saveMemo.isPending || saveMemo.isError;

    if (!hasUnsavedChanges) {
      return;
    }

    if (saveTimerRef.current !== null) {
      clearTimeout(saveTimerRef.current);
      saveTimerRef.current = null;
      pendingSaveRef.current = null;
    }

    await saveMemo.mutateAsync();
  };

  useEffect(() => {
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
    isSaving: saveMemo.isPending,
    editMemo,
    appendAttachments,
    removeImage,
    removeFile,
    retrySave,
    flushSave,
    applySavedContent,
    saveError: saveMemo.error,
  };
};
