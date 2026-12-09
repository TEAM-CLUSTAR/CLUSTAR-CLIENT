import { FocusEvent, useEffect, useRef } from 'react';

import { Icon } from '@cds/icon';

import { TagNode } from '@shared/apis/tag/type';
import ParentTagList from '@shared/components/parent-tag-list/parent-tag-list';
import TagCheckTree from '@shared/components/tag-check-tree/tag-check-tree';
import { TreeNode } from '@shared/utils/build-tree';

import TagInputField, {
  TagInputFieldProps,
} from './tag-input-field/tag-input-field';

import * as styles from './tag-popover.css';

type TagPopoverProps = Omit<TagInputFieldProps, 'onRemoveTag'> & {
  parentTags: TagNode[];
  hasNoParentTags: boolean;
  onSelectParent: (tagId: number) => void;
  tagTree?: TreeNode<TagNode>;
  onToggleTag: (tagId: number) => void;
  revealedTagId?: number;
  onClose: () => void;
};

const TagPopover = (props: TagPopoverProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(props.onClose);
  onCloseRef.current = props.onClose;

  useEffect(() => {
    const container = containerRef.current;
    if (props.isOpen && !container?.contains(document.activeElement)) {
      container?.focus();
    }
  }, [props.isOpen]);

  useEffect(() => {
    if (!props.isOpen) return;

    const handlePointerDownOutside = (event: PointerEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        onCloseRef.current();
      }
    };

    document.addEventListener('pointerdown', handlePointerDownOutside);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDownOutside);
    };
  }, [props.isOpen]);

  const isCreating =
    (props.value.trim() !== '' && props.revealedTagId === undefined) ||
    props.hasNoParentTags;

  const handleCreateClick = () => {
    if (props.onEnter(props.value)) {
      props.onChange('');
    }
  };

  const handleBlur = ({
    currentTarget,
    relatedTarget,
  }: FocusEvent<HTMLElement>) => {
    if (
      !(relatedTarget instanceof Node && currentTarget.contains(relatedTarget))
    ) {
      props.onClose();
    }
  };

  return (
    <div
      ref={containerRef}
      className={styles.container}
      onBlur={handleBlur}
      tabIndex={-1}
    >
      <TagInputField
        selectedTags={props.selectedTags}
        onRemoveTag={props.onToggleTag}
        isOpen={props.isOpen}
        onFocus={props.onFocus}
        onEnter={props.onEnter}
        value={props.value}
        onChange={props.onChange}
      />

      {props.isOpen && (
        <>
          {!isCreating && props.tagTree && (
            <div className={styles.panel}>
              <span className={styles.label}>
                태그 선택({props.selectedTags.length}개)
              </span>

              <div className={styles.contentContainer}>
                <ParentTagList
                  tags={props.parentTags}
                  selectedTagId={props.tagTree.tagId}
                  onSelect={props.onSelectParent}
                />
                <div className={styles.treeContainer}>
                  <TagCheckTree
                    key={props.tagTree.tagId}
                    tag={props.tagTree}
                    selectedIds={props.selectedTags.map((tag) => tag.tagId)}
                    onToggle={props.onToggleTag}
                    revealedTagId={props.revealedTagId}
                  />
                </div>
              </div>
            </div>
          )}

          {isCreating && (
            <div className={styles.panel}>
              <span className={styles.label}>태그 생성</span>

              <button
                type="button"
                className={styles.createFieldButton}
                onMouseDown={(event) => event.preventDefault()}
                onClick={handleCreateClick}
              >
                <Icon name="ic_plus" size={20} color="secondary" />
                <span className={styles.createText}>
                  {props.value || '새로운 태그명'}
                </span>
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default TagPopover;
