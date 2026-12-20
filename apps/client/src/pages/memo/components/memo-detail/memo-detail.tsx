import { useRef, useState } from 'react';

import { Popover } from '@cds/ui';

import { useMemoAutoSave } from '@pages/memo/hooks/use-memo-auto-save';
import { useMemoTagEditor } from '@pages/memo/hooks/use-memo-tag-editor';
import { MemoType } from '@pages/memo/types/memo-type';

import { formatDateTime } from '@shared/utils/format-date';

import EditorSection from '../editor-section/editor-section';
import FooterSection from '../footer-section/footer-section';
import HeaderSection from '../header-section/header-section';
import MetaSection from '../meta-section/meta-section';
import TagPicker from '../tag-picker/tag-picker';

import * as styles from './memo-detail.css';

interface MemoDetailProps {
  initialMemo: MemoType;
}

const MemoDetail = ({ initialMemo }: MemoDetailProps) => {
  const { memo, isSaving, editMemo } = useMemoAutoSave({
    memoId: initialMemo.memoId,
    savedMemo: initialMemo,
  });
  const tagEditor = useMemoTagEditor({ tagList: memo.tagList, editMemo });
  const [isTagPickerOpen, setIsTagPickerOpen] = useState(false);
  const tagListRef = useRef<HTMLDivElement>(null);
  const tagFieldRef = useRef<HTMLDivElement>(null);

  const handleAddAttachment = () => {
    // @TODO: 첨부 추가 연결
  };

  return (
    <div className={styles.container}>
      <HeaderSection
        title={memo.title}
        firstTag={memo.tagList[0]}
        isSaving={isSaving}
      />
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
          <EditorSection
            value={memo.content}
            onChange={(content) => editMemo({ content })}
          />
        </article>
      </div>
      <div className={styles.footer}>
        <FooterSection
          fileCount={memo.files.length}
          imageCount={memo.images.length}
          charCount={memo.content.length}
          isReviewing={false}
          onAddAttachment={handleAddAttachment}
        />
      </div>
    </div>
  );
};

export default MemoDetail;
