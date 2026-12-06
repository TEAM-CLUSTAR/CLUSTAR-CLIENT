import { useEffect, useRef } from 'react';

import { Icon } from '@cds/icon';

import { TagNode } from '@shared/apis/tag/type';
import TreeLine from '@shared/components/tree-line/tree-line';
import { TreeNode } from '@shared/utils/build-tree';

import * as styles from './tag-check-tree-item.css';

interface TagCheckTreeItemProps {
  tag: TreeNode<TagNode>;
  selectedIds: Set<number>;
  onToggle: (tagId: number) => void;
  collapsedIds: Set<number>;
  onToggleExpand: (tagId: number) => void;
  revealedTagId?: number;
}

const TagCheckTreeItem = ({
  tag,
  selectedIds,
  onToggle,
  collapsedIds,
  onToggleExpand,
  revealedTagId,
}: TagCheckTreeItemProps) => {
  const rowRef = useRef<HTMLDivElement>(null);
  const isRevealed = tag.tagId === revealedTagId;

  useEffect(() => {
    if (isRevealed) {
      rowRef.current?.scrollIntoView({ block: 'nearest' });
    }
  }, [isRevealed]);

  const hasChildren = tag.children.length > 0;
  const isExpanded = !collapsedIds.has(tag.tagId);
  const isChecked = selectedIds.has(tag.tagId);

  const handleExpandClick = () => {
    onToggleExpand(tag.tagId);
  };

  const handleToggleClick = () => {
    onToggle(tag.tagId);
  };

  return (
    <TreeLine.Item>
      <div ref={rowRef} className={styles.row}>
        {hasChildren && (
          <button
            type="button"
            className={styles.expandButton({ isExpanded })}
            onClick={handleExpandClick}
            aria-label={isExpanded ? '하위 태그 접기' : '하위 태그 펼치기'}
          >
            <Icon
              name="ic_chevron_down"
              size={20}
              color={isExpanded ? 'secondary' : 'disabled'}
              className={styles.chevronButton({ isExpanded })}
            />
          </button>
        )}

        <button
          type="button"
          className={styles.content}
          onClick={handleToggleClick}
          aria-pressed={isChecked}
        >
          <Icon
            name={isChecked ? 'ic_checkbox_on' : 'ic_checkbox_off'}
            size={24}
            color="secondary"
            className={styles.checkboxBox}
          />
          <span className={styles.tagName}>{tag.name}</span>
        </button>
      </div>

      {hasChildren && (
        <div className={styles.branchContainer({ isExpanded })}>
          <div className={styles.branchInner}>
            <TreeLine.Branch>
              {tag.children.map((child) => (
                <TagCheckTreeItem
                  key={child.tagId}
                  tag={child}
                  selectedIds={selectedIds}
                  onToggle={onToggle}
                  collapsedIds={collapsedIds}
                  onToggleExpand={onToggleExpand}
                  revealedTagId={revealedTagId}
                />
              ))}
            </TreeLine.Branch>
          </div>
        </div>
      )}
    </TreeLine.Item>
  );
};

export default TagCheckTreeItem;
