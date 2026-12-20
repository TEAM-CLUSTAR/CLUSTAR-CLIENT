import { ReactNode } from 'react';

import { TagNode } from '@shared/apis/tag/type';
import TreeLine, {
  TreeBranchType,
} from '@shared/components/tree-line/tree-line';
import { TreeNode } from '@shared/utils/build-tree';

import * as styles from './tag-tree.css';

export interface TagTreeItemState {
  hasChildren: boolean;
  isExpanded: boolean;
}

interface TagTreeProps {
  tags: TreeNode<TagNode>[];
  expandedIds: ReadonlySet<number>;
  renderItem: (tag: TreeNode<TagNode>, state: TagTreeItemState) => ReactNode;
}

interface TagTreeItemProps extends Omit<TagTreeProps, 'tags'> {
  tag: TreeNode<TagNode>;
  branches: TreeBranchType[];
}

const toAncestorBranch = (branch: TreeBranchType): TreeBranchType => {
  if (branch === 'branch' || branch === 'line') {
    return 'line';
  }

  return 'none';
};

const getChildBranches = (
  parentBranches: TreeBranchType[],
  isLastChild: boolean,
): TreeBranchType[] => [
  ...parentBranches.map(toAncestorBranch),
  isLastChild ? 'last' : 'branch',
];

const TagTreeItem = ({
  tag,
  branches,
  expandedIds,
  renderItem,
}: TagTreeItemProps) => {
  const hasChildren = tag.children.length > 0;
  const isExpanded = expandedIds.has(tag.tagId);
  const lastChildIndex = tag.children.length - 1;

  return (
    <li className={styles.item}>
      <div className={styles.row}>
        {branches.length > 0 && <TreeLine branches={branches} />}
        <div className={styles.content}>
          {renderItem(tag, { hasChildren, isExpanded })}
        </div>
      </div>
      {hasChildren && (
        <div className={styles.branchContainer({ isExpanded })}>
          <ul className={styles.branchInner}>
            {tag.children.map((child, index) => (
              <TagTreeItem
                key={child.tagId}
                tag={child}
                branches={getChildBranches(branches, index === lastChildIndex)}
                expandedIds={expandedIds}
                renderItem={renderItem}
              />
            ))}
          </ul>
        </div>
      )}
    </li>
  );
};

const TagTree = ({ tags, expandedIds, renderItem }: TagTreeProps) => {
  return (
    <ul className={styles.root}>
      {tags.map((tag) => (
        <TagTreeItem
          key={tag.tagId}
          tag={tag}
          branches={[]}
          expandedIds={expandedIds}
          renderItem={renderItem}
        />
      ))}
    </ul>
  );
};

export default TagTree;
