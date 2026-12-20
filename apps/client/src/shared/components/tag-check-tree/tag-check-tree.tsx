import { useState } from 'react';

import { TagNode } from '@shared/apis/tag/type';
import TagTree from '@shared/components/tag-tree/tag-tree';
import { useTreeExpansion } from '@shared/hooks/use-tree-expansion';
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
  const idsToReveal = getIdsToExpand(tag, revealedTagId);
  const { expandedIds, toggle, expand } = useTreeExpansion([
    tag.tagId,
    ...idsToReveal,
  ]);

  const revealKey = idsToReveal.join();
  const [previousRevealKey, setPreviousRevealKey] = useState(revealKey);
  if (revealKey !== previousRevealKey) {
    setPreviousRevealKey(revealKey);
    expand(idsToReveal);
  }

  const selectedIdSet = new Set(selectedIds);

  return (
    <TagTree
      tags={[tag]}
      variant="checkbox"
      expandedIds={expandedIds}
      renderItem={(node, { hasChildren, isExpanded }) => (
        <TagCheckTreeItem
          name={node.name}
          hasChildren={hasChildren}
          isExpanded={isExpanded}
          isChecked={selectedIdSet.has(node.tagId)}
          isRevealed={node.tagId === revealedTagId}
          onToggle={() => onToggle(node.tagId)}
          onToggleExpand={() => toggle(node.tagId)}
        />
      )}
    />
  );
};

export default TagCheckTree;
