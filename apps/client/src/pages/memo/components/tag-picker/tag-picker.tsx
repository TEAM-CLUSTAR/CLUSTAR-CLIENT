import { KeyboardEvent } from 'react';

import { Icon } from '@cds/icon';
import { Tag } from '@cds/ui';

import { SelectedTag } from '@pages/memo/hooks/use-memo-tag-editor';

import { TagNode } from '@shared/apis/tag/type';
import TagTree from '@shared/components/tag-tree/tag-tree';
import { useTreeExpansion } from '@shared/hooks/use-tree-expansion';
import { TreeNode } from '@shared/utils/build-tree';

import InfoBox from './info-box/Info-box';
import TagPickerItem from './tag-picker-item/tag-picker-item';

import * as styles from './tag-picker.css';

const getParentTagIds = (tags: TreeNode<TagNode>[]): number[] =>
  tags
    .filter((tag) => tag.children.length > 0)
    .flatMap((tag) => [tag.tagId, ...getParentTagIds(tag.children)]);

interface TagPickerProps {
  allTags: TreeNode<TagNode>[];
  selectedTagIds: ReadonlySet<number>;
  selectedTags: SelectedTag[];
  inputValue: string;
  errorMessage?: string;
  canCreateTag: boolean;
  onChangeInput: (value: string) => void;
  onSubmitInput: () => void;
  onToggleTag: (tagId: number) => void;
  onRemoveTag: (tagId: number) => void;
  onClearTags: () => void;
}

const TagPicker = ({
  allTags,
  selectedTagIds,
  selectedTags,
  inputValue,
  errorMessage,
  canCreateTag,
  onChangeInput,
  onSubmitInput,
  onToggleTag,
  onRemoveTag,
  onClearTags,
}: TagPickerProps) => {
  const { expandedIds: collapsedIds, toggle: toggleCollapsed } =
    useTreeExpansion();
  const expandedIds = new Set(
    getParentTagIds(allTags).filter((id) => !collapsedIds.has(id)),
  );

  const handleInputKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key !== 'Enter' || event.nativeEvent.isComposing) {
      return;
    }

    event.preventDefault();
    onSubmitInput();
  };

  return (
    <div className={styles.container}>
      <div className={styles.field({ hasError: errorMessage !== undefined })}>
        <div className={styles.chips}>
          {selectedTags.map((tag) => (
            <Tag
              key={tag.tagId}
              text={tag.label}
              color={tag.color}
              size="md"
              onRemove={() => onRemoveTag(tag.tagId)}
            />
          ))}
          <div className={styles.searchField} data-value={inputValue}>
            <input
              className={styles.searchInput}
              aria-label="태그 입력"
              aria-invalid={errorMessage !== undefined}
              value={inputValue}
              onChange={(event) => onChangeInput(event.target.value)}
              onKeyDown={handleInputKeyDown}
              placeholder={
                selectedTags.length === 0 ? '태그를 입력해주세요' : ''
              }
            />
          </div>
        </div>
        {selectedTags.length > 0 && (
          <button
            type="button"
            className={styles.clearButton}
            aria-label="선택한 태그 모두 지우기"
            onClick={onClearTags}
          >
            <Icon name="close" size={24} color="secondary" />
          </button>
        )}
      </div>

      {errorMessage && (
        <InfoBox
          type="error"
          icon={<Icon name="warning" size={16} color="danger" />}
          message={errorMessage}
        />
      )}

      {canCreateTag && (
        <InfoBox
          type="create"
          icon={<Icon name="plus" size={16} color="brand" />}
          message={`'${inputValue.trim()}' 새 태그 만들기`}
          onClick={onSubmitInput}
        />
      )}

      {allTags.length > 0 && (
        <div role="listbox" aria-multiselectable className={styles.list}>
          <TagTree
            tags={allTags}
            expandedIds={expandedIds}
            renderItem={(tag, { hasChildren, isExpanded }) => (
              <TagPickerItem
                name={tag.name}
                color={tag.color}
                hasChildren={hasChildren}
                isExpanded={isExpanded}
                isSelected={selectedTagIds.has(tag.tagId)}
                onClick={() => onToggleTag(tag.tagId)}
                onToggleExpand={() => toggleCollapsed(tag.tagId)}
              />
            )}
          />
        </div>
      )}
    </div>
  );
};

export default TagPicker;
