import { useRef, useState } from 'react';

import { Popover } from '@cds/ui';

import { useMemoAutoSave } from '@pages/memo/hooks/use-memo-auto-save';
import { useMemoTagEditor } from '@pages/memo/hooks/use-memo-tag-editor';
import { MemoType } from '@pages/memo/types/memo-type';

import { formatDateTime } from '@shared/utils/format-date';

import EditorSection from '../editor-section/editor-section';
import MetaSection from '../meta-section/meta-section';
import TagPicker from '../tag-picker/tag-picker';

import * as styles from './memo-detail.css';

interface MemoDetailProps {
  initialMemo: MemoType;
}

const MemoDetail = ({ initialMemo }: MemoDetailProps) => {
  const { memo, editMemo } = useMemoAutoSave({
    memoId: initialMemo.memoId,
    savedMemo: initialMemo,
  });
  const tagEditor = useMemoTagEditor({ tagList: memo.tagList, editMemo });
  const [isTagPickerOpen, setIsTagPickerOpen] = useState(false);
  const tagListRef = useRef<HTMLDivElement>(null);
  const tagFieldRef = useRef<HTMLDivElement>(null);

  return (
    <div className={styles.container}>
      {/* @TODO: headerSection 구현 
      <HeaderSection /> */}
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
        <EditorSection
          value={memo.content}
          onChange={(content) => editMemo({ content })}
        />
      </article>
      {/* @TODO: Footer 구현 */}
    </div>
  );
};

export default MemoDetail;
