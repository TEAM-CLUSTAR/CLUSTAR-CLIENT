import { ChangeEvent, useRef, useState } from 'react';
import {
  AiReviewPanel,
  ReviewEditorLayer,
  useAiReview,
} from '@features/ai-review-panel';
import { createPortal } from 'react-dom';
import { useOutletContext } from 'react-router';

import { Icon } from '@cds/icon';
import { Popover, toast } from '@cds/ui';

import {
  ATTACHMENT_ACCEPT,
  useAttachmentUpload,
} from '@pages/memo/hooks/use-attachment-upload';
import { useMemoAutoSave } from '@pages/memo/hooks/use-memo-auto-save';
import { useMemoTagEditor } from '@pages/memo/hooks/use-memo-tag-editor';
import { MemoType } from '@pages/memo/types/memo-type';

import Callout from '@shared/components/callout/callout';
import ConfirmModal from '@shared/components/confirm-modal/confirm-modal';
import { downloadFile } from '@shared/utils/download-file';
import { formatDateTime } from '@shared/utils/format-date';

import AttachmentSection from '../attachment-section/attachment-section';
import EditorSection from '../editor-section/editor-section';
import FooterSection from '../footer-section/footer-section';
import HeaderSection, { SaveStatus } from '../header-section/header-section';
import MetaSection from '../meta-section/meta-section';
import TagPicker from '../tag-picker/tag-picker';

import * as styles from './memo-detail.css';

interface MemoDetailProps {
  initialMemo: MemoType;
}

const MemoDetail = ({ initialMemo }: MemoDetailProps) => {
  const sidePanelSlot = useOutletContext<HTMLElement | null>();
  const {
    memo,
    savedMemoId,
    isSaving,
    saveError,
    editMemo,
    appendAttachments,
    removeImage,
    removeFile,
    retrySave,
    flushSave,
    applySavedContent,
  } = useMemoAutoSave({
    memoId: initialMemo.memoId,
    savedMemo: initialMemo,
  });
  const {
    reviewId,
    reviewStatus,
    requestReview,
    endReview,
    dismissEnded,
    gaps,
    submitAnswer,
    reflect,
    closePreview,
    changeRefinedText,
    insert,
  } = useAiReview({
    memoId: savedMemoId,
    flushSave,
    onInserted: applySavedContent,
  });
  const [selectedGapId, setSelectedGapId] = useState<number>();
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [hoveredGapId, setHoveredGapId] = useState<number>();
  const [isStartModalOpen, setIsStartModalOpen] = useState(false);
  const [isEndModalOpen, setIsEndModalOpen] = useState(false);
  const tagEditor = useMemoTagEditor({ tagList: memo.tagList, editMemo });
  const [isTagPickerOpen, setIsTagPickerOpen] = useState(false);
  const tagListRef = useRef<HTMLDivElement>(null);
  const tagFieldRef = useRef<HTMLDivElement>(null);

  const getSaveStatus = (): SaveStatus => {
    if (isSaving) return 'saving';
    if (saveError) return 'failed';
    if (savedMemoId === null) return 'idle';
    return 'saved';
  };
  const saveStatus = getSaveStatus();

  const { pendingAttachments, addFiles, retryUpload, removePending } =
    useAttachmentUpload({
      memoId: initialMemo.memoId,
      images: memo.images,
      files: memo.files,
      onUploaded: appendAttachments,
    });
  const attachmentInputRef = useRef<HTMLInputElement>(null);

  const isEditLocked =
    reviewStatus === 'reviewing' || reviewStatus === 'completed';

  const hasRemainingGap = gaps.some(({ status }) => status !== 'applied');

  const detailGapId = isDetailOpen ? selectedGapId : undefined;

  const handleSelectGap = (findingId?: number) => {
    if (detailGapId !== undefined && detailGapId !== findingId) {
      closePreview(detailGapId);
    }
    setSelectedGapId(findingId);
    setIsDetailOpen(findingId !== undefined);
  };

  const handleCloseDetail = () => {
    if (detailGapId !== undefined) closePreview(detailGapId);
    setIsDetailOpen(false);
  };

  const handleChangeContent = (content: string) => {
    if (reviewStatus === 'ended') dismissEnded();
    editMemo({ content });
  };

  const handleEndReview = () => {
    if (gaps.length > 0) {
      setIsEndModalOpen(true);
      return;
    }
    endReview();
  };

  const handleAddAttachment = () => {
    attachmentInputRef.current?.click();
  };

  const handleAttachmentChange = (event: ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = Array.from(event.target.files ?? []);
    event.target.value = '';

    if (selectedFiles.length > 0) {
      addFiles(selectedFiles);
    }
  };

  const handleDownload = async (url: string, fileName: string) => {
    try {
      await downloadFile(url, fileName);
    } catch {
      toast.error('파일을 내려받지 못했어요');
    }
  };

  return (
    <div className={styles.container}>
      <HeaderSection
        title={memo.title || '새로운 메모'}
        firstTag={memo.tagList[0]}
        saveStatus={saveStatus}
      />
      {saveStatus === 'failed' && (
        <div className={styles.saveErrorNotice}>
          <div className={styles.saveErrorCallout}>
            <Callout
              variant="danger"
              icon={<Icon name="error" size={20} color="danger" />}
              description="연결이 끊겨 저장하지 못했어요. 네트워크 연결을 확인한 뒤 다시 시도해 주세요."
              actionLabel="다시 시도"
              onClick={retrySave}
            />
          </div>
        </div>
      )}
      <div className={styles.layoutContainer}>
        <article className={styles.metaEditorContainer}>
          <MetaSection
            title={memo.title}
            onChangeTitle={(title) => editMemo({ title })}
            createAt={formatDateTime(memo.createdAt)}
            selectedTags={tagEditor.selectedTags}
            onTagClick={() => setIsTagPickerOpen((isOpen) => !isOpen)}
            isTagEditorOpen={isTagPickerOpen}
            onRemoveTag={tagEditor.deselectTag}
            tagListRef={tagListRef}
            tagFieldRef={tagFieldRef}
            isReadOnly={isEditLocked}
          />
          <Popover
            open={isTagPickerOpen}
            anchorRef={tagListRef}
            triggerRef={tagFieldRef}
            // TagPicker 안의 칩이 태그 목록 칩과 같은 자리에 오도록 맞춘 임시 값
            offset={{ x: -17, y: -17 }}
            onOutsideClick={() => setIsTagPickerOpen(false)}
            onEscapeKeyDown={() => setIsTagPickerOpen(false)}
            className={styles.tagPickerPopover}
          >
            <TagPicker
              allTags={tagEditor.visibleTagTree}
              selectedTagIds={tagEditor.selectedTagIds}
              selectedTags={tagEditor.selectedTags}
              inputValue={tagEditor.tagInputValue}
              errorMessage={tagEditor.tagInputError}
              canCreateTag={tagEditor.canCreateTag}
              onChangeInput={tagEditor.handleTagInputChange}
              onSubmitInput={tagEditor.handleCreateTag}
              onToggleTag={tagEditor.handleToggleTag}
              onRemoveTag={tagEditor.deselectTag}
              onClearTags={tagEditor.clearTags}
            />
          </Popover>
        </article>
        <hr className={styles.divider} />
        <article className={styles.metaEditorContainer}>
          <ReviewEditorLayer
            content={memo.content}
            gaps={gaps}
            detailGapId={detailGapId}
            hoveredGapId={hoveredGapId}
            onHoverGap={setHoveredGapId}
            onOpenGap={handleSelectGap}
            onChangeRefinedText={changeRefinedText}
            onCancelReflect={closePreview}
          >
            <EditorSection
              value={memo.content}
              onChange={handleChangeContent}
              isReadOnly={isEditLocked}
            />
          </ReviewEditorLayer>
          <AttachmentSection
            files={memo.files}
            images={memo.images}
            pendingAttachments={pendingAttachments}
            isReadOnly={isEditLocked}
            onDownload={handleDownload}
            onRemoveFile={removeFile}
            onRemoveImage={removeImage}
            onRetryUpload={retryUpload}
            onCancelUpload={removePending}
          />
        </article>
      </div>
      <div className={styles.footer}>
        <FooterSection
          fileCount={memo.files.length}
          imageCount={memo.images.length}
          charCount={memo.content.length}
          isReviewing={reviewStatus === 'completed'}
          isAnalyzing={reviewStatus === 'reviewing'}
          isUploading={pendingAttachments.some(
            ({ status }) => status === 'uploading',
          )}
          onAddAttachment={handleAddAttachment}
          onRequestReview={() => setIsStartModalOpen(true)}
          onEndReview={handleEndReview}
        />
        <input
          ref={attachmentInputRef}
          className={styles.hiddenInput}
          type="file"
          accept={ATTACHMENT_ACCEPT}
          multiple
          onChange={handleAttachmentChange}
        />
      </div>
      <ConfirmModal
        open={isStartModalOpen}
        onOpenChange={setIsStartModalOpen}
        title="AI 검토를 시작할까요?"
        description={
          '검토하는 동안에는 메모 내용을 수정할 수 없고\n첨부를 추가하거나 삭제할 수 없어요.'
        }
        hasSecondary
        confirmLabel="검토 시작"
        onConfirm={requestReview}
      />
      <ConfirmModal
        open={isEndModalOpen}
        onOpenChange={setIsEndModalOpen}
        title="검토를 종료할까요?"
        description={`${hasRemainingGap ? '아직 채우지 않은 빈틈이 있어요.\n' : ''}종료하면 이번 검토의 대화는 다시 볼 수 없어요.\n반영한 문장은 본문에 남아요.`}
        hasSecondary
        confirmLabel="검토 종료"
        onConfirm={endReview}
      />
      {sidePanelSlot &&
        createPortal(
          <AiReviewPanel
            key={reviewId}
            reviewStatus={reviewStatus}
            gaps={gaps}
            selectedGapId={selectedGapId}
            isDetailOpen={isDetailOpen}
            hoveredGapId={hoveredGapId}
            onSelectGap={handleSelectGap}
            onCloseDetail={handleCloseDetail}
            onSubmitAnswer={submitAnswer}
            onReflect={reflect}
            onCancelReflect={closePreview}
            onInsert={insert}
          />,
          sidePanelSlot,
        )}
    </div>
  );
};

export default MemoDetail;
