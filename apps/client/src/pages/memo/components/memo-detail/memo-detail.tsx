import { ChangeEvent, ReactNode, useEffect, useRef, useState } from 'react';
import TagPopover from '@features/tag-popover/tag-popover';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { Icon } from '@cds/icon';
import { toast, Tooltip } from '@cds/ui';

import { MEMOS_KEY } from '@pages/memos/apis/query-key';

import { useRestoreMemo } from '@shared/apis/trash/queries';
import { TRASH_KEY } from '@shared/apis/trash/query-key';
import ConfirmModal from '@shared/components/confirm-modal/confirm-modal';
import { MarkdownEditor } from '@shared/markdown-editor';
import { formatFullDate } from '@shared/utils/format-date';

import { toMemoDetail, useDeleteMemo, useGetMemo } from '../../apis/queries';
import { MEMO_KEY } from '../../apis/query-key';
import { useMemoAttachments } from '../../hooks/use-memo-attachments';
import { useMemoAutoSave } from '../../hooks/use-memo-auto-save';
import { useMemoTagEditor } from '../../hooks/use-memo-tag-editor';
import File from '../file/file';

import * as styles from './memo-detail.css';

interface MemoDetailProps {
  /** 아직 서버에 만들어지지 않은 새 메모면 null */
  memoId: number | null;
  onMemoCreated: (memoId: number, title: string) => void;
  onDeleteMemo: () => void;
  onTitleChange: (title: string) => void;
  defaultTagPopoverOpen?: boolean;
}

const MemoDetail = ({
  memoId,
  onMemoCreated,
  onDeleteMemo,
  onTitleChange,
  defaultTagPopoverOpen = false,
}: MemoDetailProps) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const queryClient = useQueryClient();

  const { data: memoData } = useQuery({
    ...useGetMemo(memoId),
    select: toMemoDetail,
  });

  const { memo, savedMemoId, hasDraft, editMemo } = useMemoAutoSave({
    memoId,
    savedMemo: memoData,
  });

  useEffect(() => {
    if (savedMemoId !== null && savedMemoId !== memoId) {
      onMemoCreated(savedMemoId, memo.title);
    }
  }, [savedMemoId, memoId, memo.title, onMemoCreated]);

  const [openedAt] = useState(() => new Date().toISOString());

  const { attachFiles } = useMemoAttachments();

  const { mutate: restoreMemo } = useMutation({
    ...useRestoreMemo(),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: MEMOS_KEY.ALL });
      queryClient.invalidateQueries({ queryKey: TRASH_KEY.ALL });
    },
  });

  const { mutate: deleteMemo } = useMutation({
    ...useDeleteMemo(),
    onSuccess: (_, deletedMemoId) => {
      queryClient.invalidateQueries({ queryKey: MEMOS_KEY.ALL });
      queryClient.invalidateQueries({ queryKey: TRASH_KEY.ALL });
      queryClient.removeQueries({ queryKey: MEMO_KEY.GET(deletedMemoId) });
      toast.info('메모를 휴지통으로 옮겼어요', {
        action: {
          text: '실행 취소',
          onClick: () => restoreMemo(deletedMemoId),
        },
      });
    },
  });

  const [isTagPopoverOpen, setIsTagPopoverOpen] = useState(
    defaultTagPopoverOpen,
  );
  const [tagInputValue, setTagInputValue] = useState('');
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const { title, content, images, files, tagList } = memo;
  const createdAt = memoData?.createdAt ?? openedAt;
  const isSavedMemo = memoId !== null;
  const {
    parentTags,
    hasNoParentTags,
    activeParent,
    setActiveParentId,
    handleToggleTag,
    handleCreateTag,
    isTagLimitExceeded,
    setIsTagLimitExceeded,
  } = useMemoTagEditor({ tagList, editMemo });

  const handleTitleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const nextTitle = event.target.value;

    editMemo({ title: nextTitle });
    onTitleChange(nextTitle);
  };

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = Array.from(event.target.files ?? []);
    event.target.value = '';

    if (selectedFiles.length === 0) {
      return;
    }

    attachFiles(
      { selectedFiles, currentImages: images, currentFiles: files },
      {
        onSuccess: (attached) => {
          editMemo({
            images: [...images, ...attached.images],
            files: [...files, ...attached.files],
          });
        },
      },
    );
  };

  const handleConfirmDelete = () => {
    if (memoId === null) {
      return;
    }

    deleteMemo(memoId);
    onDeleteMemo();
  };

  // 기존 메모를 다 받아오기 전에 편집하지 못하도록 가드.
  // TODO: 디자인이 나오면 스켈레톤으로 교체.
  const isWaitingForSavedMemo =
    memoId !== null && memoData === undefined && !hasDraft;

  if (isWaitingForSavedMemo) {
    return <div className={styles.root} aria-busy="true" />;
  }

  return (
    <>
      <div className={styles.root}>
        <div className={styles.container}>
          <div className={styles.bodyGroup}>
            <div className={styles.contentGroup}>
              {/* 태그 선택 섹션 */}
              {tagInputValue.trim() !== '' || hasNoParentTags ? (
                <TagPopover
                  mode="create"
                  selectedTags={tagList}
                  onRemoveTag={handleToggleTag}
                  isOpen={isTagPopoverOpen}
                  onFocus={() => setIsTagPopoverOpen(true)}
                  onEnter={handleCreateTag}
                  value={tagInputValue}
                  onChange={setTagInputValue}
                  newTagName={tagInputValue}
                  onCreate={() => {
                    const created = handleCreateTag(tagInputValue);
                    if (created) setTagInputValue('');
                  }}
                  onClose={() => setIsTagPopoverOpen(false)}
                />
              ) : (
                activeParent && (
                  <TagPopover
                    mode="browse"
                    selectedTags={tagList}
                    onRemoveTag={handleToggleTag}
                    isOpen={isTagPopoverOpen}
                    onFocus={() => setIsTagPopoverOpen(true)}
                    onChange={setTagInputValue}
                    parentTags={parentTags}
                    selectedParentId={activeParent.tagId}
                    onSelectParent={setActiveParentId}
                    tagTree={activeParent}
                    selectedIds={tagList.map((tag) => tag.tagId)}
                    onToggleTag={handleToggleTag}
                    onClose={() => setIsTagPopoverOpen(false)}
                  />
                )
              )}

              {/* 제목 섹션 */}
              <input
                className={styles.title}
                value={title}
                maxLength={36}
                placeholder="제목을 입력해주세요."
                aria-label="메모 제목"
                onChange={handleTitleChange}
              />
            </div>

            {/* 마크다운 본문 섹션 */}
            <MarkdownEditor
              value={content}
              onChange={(markdown) => editMemo({ content: markdown })}
            >
              <MarkdownEditor.Input
                className={styles.content}
                placeholder="내용을 입력해주세요."
              />
            </MarkdownEditor>
          </div>

          {/* 파일 섹션 */}
          {files.length > 0 && (
            <div className={styles.fileList}>
              {files.map((file) => (
                <File
                  key={file.status === 'saved' ? file.fileId : file.s3Key}
                  file={file}
                />
              ))}
            </div>
          )}

          {/* 이미지 섹션 */}
          {images.length > 0 && (
            <div className={styles.imageGrid}>
              {images.map((image) => (
                // TODO: 이미지 개별 삭제 기능 추가
                <div
                  key={image.status === 'saved' ? image.imageId : image.s3Key}
                  className={styles.imageItem}
                >
                  <img
                    className={styles.image}
                    src={image.imageUrl}
                    alt={image.imageName ?? ''}
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* footer 섹션 */}
        <div className={styles.footer}>
          <time className={styles.date} dateTime={createdAt}>
            {formatFullDate(createdAt)}
          </time>
          <Divider />

          <div className={styles.count}>
            <Icon name="ic_file" size={28} color="primary" />
            <span>{files.length}</span>
          </div>
          <div className={styles.count}>
            <Icon name="ic_img" size={28} color="primary" />
            <span>{images.length}</span>
          </div>

          <Divider />

          <HoverTooltip title="사진 및 파일 업로드">
            <button
              className={styles.iconButton}
              type="button"
              onClick={() => fileInputRef.current?.click()}
            >
              <Icon name="ic_plus" size={24} color="primary" />
            </button>
          </HoverTooltip>
          <input
            ref={fileInputRef}
            className={styles.hiddenInput}
            type="file"
            multiple
            onChange={handleFileChange}
          />

          <Divider />

          <HoverTooltip title="메모 삭제하기">
            <button
              className={styles.iconButton}
              type="button"
              disabled={!isSavedMemo}
              onClick={() => setIsDeleteModalOpen(true)}
            >
              <Icon
                name="ic_trash"
                size={24}
                color={isSavedMemo ? 'primary' : 'disabled'}
              />
            </button>
          </HoverTooltip>
        </div>
      </div>

      <ConfirmModal
        open={isDeleteModalOpen}
        onOpenChange={setIsDeleteModalOpen}
        title="메모를 휴지통으로 옮길까요?"
        description="휴지통에서 언제든 다시 복원할 수 있어요."
        confirmLabel="휴지통으로 이동"
        confirmIcon={<Icon name="ic_trash" size={20} color="inverse" />}
        hasSecondary
        type="danger"
        onConfirm={handleConfirmDelete}
      />

      <ConfirmModal
        open={isTagLimitExceeded}
        onOpenChange={setIsTagLimitExceeded}
        title="태그를 생성할 수 없습니다."
        description="태그는 최대 10개까지 추가할 수 있습니다."
        hasClose
      />
    </>
  );
};

const Divider = () => <span className={styles.divider} />;

interface HoverTooltipProps {
  title: string;
  description?: string;
  children: ReactNode;
}

const HoverTooltip = ({ title, description, children }: HoverTooltipProps) => {
  return (
    <div className={styles.tooltipWrapper}>
      {children}
      <div className={styles.tooltipBubble}>
        <Tooltip title={title} description={description} />
      </div>
    </div>
  );
};

export default MemoDetail;
