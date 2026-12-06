import { useEffect, useState } from 'react';

import { TagNode } from '@shared/apis/tag/type';
import TreeLine from '@shared/components/tree-line/tree-line';
import { TreeNode } from '@shared/utils/build-tree';

import TagCheckTreeItem from './tag-check-tree-item/tag-check-tree-item';

interface TagCheckTreeProps {
  tag: TreeNode<TagNode>;
  selectedIds: number[];
  onToggle: (tagId: number) => void;
  revealedTagId?: number;
}

const findAncestorIds = (
  node: TreeNode<TagNode>,
  targetId: number,
): number[] | undefined => {
  if (node.tagId === targetId) {
    return [];
  }

  for (const child of node.children) {
    const ancestorIds = findAncestorIds(child, targetId);
    if (ancestorIds) {
      return [node.tagId, ...ancestorIds];
    }
  }

  return undefined;
};

const getIdsToExpand = (node: TreeNode<TagNode>, tagId?: number) =>
  tagId === undefined ? [] : (findAncestorIds(node, tagId) ?? []);

const TagCheckTree = ({
  tag,
  selectedIds,
  onToggle,
  revealedTagId,
}: TagCheckTreeProps) => {
  const [expandedIds, setExpandedIds] = useState(
    () => new Set([tag.tagId, ...getIdsToExpand(tag, revealedTagId)]),
  );

  useEffect(() => {
    const idsToExpand = getIdsToExpand(tag, revealedTagId);
    setExpandedIds((prev) =>
      idsToExpand.every((id) => prev.has(id))
        ? prev
        : new Set([...prev, ...idsToExpand]),
    );
  }, [revealedTagId, tag]);

  const handleToggleExpand = (tagId: number) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(tagId)) {
        next.delete(tagId);
      } else {
        next.add(tagId);
      }
      return next;
    });
  };

  return (
    <TreeLine>
      <TagCheckTreeItem
        tag={tag}
        selectedIds={new Set(selectedIds)}
        onToggle={onToggle}
        expandedIds={expandedIds}
        onToggleExpand={handleToggleExpand}
        revealedTagId={revealedTagId}
      />
    </TreeLine>
  );
};

export default TagCheckTree;
