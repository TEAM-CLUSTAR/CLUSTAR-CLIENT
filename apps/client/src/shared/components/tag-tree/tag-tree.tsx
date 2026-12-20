import { ReactNode } from 'react';

import { TagNode } from '@shared/apis/tag/type';
import TreeLine from '@shared/components/tree-line/tree-line';
import { TreeNode } from '@shared/utils/build-tree';

import * as styles from './tag-tree.css';

export interface TagTreeItemState {
  hasChildren: boolean;
  isExpanded: boolean;
}

type TagTreeVariant = 'menu' | 'checkbox';

interface TagTreeProps {
  tags: TreeNode<TagNode>[];
  variant?: TagTreeVariant;
  expandedIds: ReadonlySet<number>;
  renderItem: (tag: TreeNode<TagNode>, state: TagTreeItemState) => ReactNode;
}

interface TagTreeItemProps extends Omit<TagTreeProps, 'tags' | 'variant'> {
  tag: TreeNode<TagNode>;
  variant: TagTreeVariant;
}

const TagTreeItem = ({
  tag,
  variant,
  expandedIds,
  renderItem,
}: TagTreeItemProps) => {
  const hasChildren = tag.children.length > 0;
  const isExpanded = expandedIds.has(tag.tagId);

  return (
    <TreeLine.Item>
      {renderItem(tag, { hasChildren, isExpanded })}
      {hasChildren && (
        <div className={styles.branchContainer({ isExpanded })}>
          <div className={styles.branchInner({ variant })}>
            <TreeLine.Branch>
              {tag.children.map((child) => (
                <TagTreeItem
                  key={child.tagId}
                  tag={child}
                  variant={variant}
                  expandedIds={expandedIds}
                  renderItem={renderItem}
                />
              ))}
            </TreeLine.Branch>
          </div>
        </div>
      )}
    </TreeLine.Item>
  );
};

const TagTree = ({
  tags,
  variant = 'menu',
  expandedIds,
  renderItem,
}: TagTreeProps) => {
  return (
    <TreeLine>
      {tags.map((tag) => (
        <TagTreeItem
          key={tag.tagId}
          tag={tag}
          variant={variant}
          expandedIds={expandedIds}
          renderItem={renderItem}
        />
      ))}
    </TreeLine>
  );
};

export default TagTree;
