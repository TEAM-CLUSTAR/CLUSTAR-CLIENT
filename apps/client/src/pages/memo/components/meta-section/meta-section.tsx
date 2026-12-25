import { Ref } from 'react';

import { Icon } from '@cds/icon';
import { Tag } from '@cds/ui';

import { SelectedTag } from '@pages/memo/hooks/use-memo-tag-editor';

import * as styles from './meta-section.css';

interface MetaSectionProps {
  title?: string;
  onChangeTitle: (title: string) => void;
  createAt?: string;
  selectedTags: SelectedTag[];
  onTagClick: () => void;
  isTagEditorOpen: boolean;
  onRemoveTag: (tagId: number) => void;
  tagListRef?: Ref<HTMLDivElement>;
  tagFieldRef?: Ref<HTMLDivElement>;
  isReadOnly: boolean;
}

const MetaSection = ({
  title,
  onChangeTitle,
  createAt,
  selectedTags,
  onTagClick,
  isTagEditorOpen,
  onRemoveTag,
  tagListRef,
  tagFieldRef,
  isReadOnly,
}: MetaSectionProps) => {
  const handleTagClick = isReadOnly ? undefined : onTagClick;

  return (
    <header className={styles.container}>
      <textarea
        className={styles.title}
        value={title}
        maxLength={100}
        readOnly={isReadOnly}
        placeholder="제목을 입력해주세요."
        aria-label="메모 제목"
        onChange={(event) => onChangeTitle(event.target.value)}
      />
      <div className={styles.metaContainer}>
        <div className={styles.meta}>
          <div className={styles.labelContainer}>
            <Icon name="clock" size={16} color="secondary" />
            <span>생성일</span>
          </div>
          <time className={styles.valueText}>{createAt}</time>
        </div>
        <div ref={tagFieldRef} className={styles.meta}>
          <button
            type="button"
            className={styles.labelContainer}
            aria-expanded={isTagEditorOpen}
            onClick={handleTagClick}
          >
            <Icon name="tag" size={16} color="secondary" />
            <span>태그</span>
          </button>
          <div
            ref={tagListRef}
            className={styles.tagList}
            onClick={handleTagClick}
          >
            {selectedTags.length ? (
              <>
                {selectedTags.map((tag) => (
                  <Tag
                    key={tag.tagId}
                    text={tag.label}
                    color={tag.color}
                    size="md"
                    onRemove={
                      isReadOnly ? undefined : () => onRemoveTag(tag.tagId)
                    }
                  />
                ))}
              </>
            ) : (
              <Tag text="미분류" color="none" size="md" />
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default MetaSection;
