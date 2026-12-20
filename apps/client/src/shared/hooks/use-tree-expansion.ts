import { useState } from 'react';

export const useTreeExpansion = (initialExpandedIds: number[] = []) => {
  const [expandedIds, setExpandedIds] = useState<ReadonlySet<number>>(
    () => new Set(initialExpandedIds),
  );

  const toggle = (id: number) => {
    setExpandedIds((previousIds) => {
      const nextIds = new Set(previousIds);

      if (nextIds.has(id)) {
        nextIds.delete(id);
      } else {
        nextIds.add(id);
      }

      return nextIds;
    });
  };

  const expand = (ids: number[]) => {
    setExpandedIds((previousIds) => {
      const isAllExpanded = ids.every((id) => previousIds.has(id));

      if (isAllExpanded) {
        return previousIds;
      }

      return new Set([...previousIds, ...ids]);
    });
  };

  return { expandedIds, toggle, expand };
};
