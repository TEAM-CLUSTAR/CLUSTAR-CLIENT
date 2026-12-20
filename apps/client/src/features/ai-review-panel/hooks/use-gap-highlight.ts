import { type RefObject, useLayoutEffect, useRef } from 'react';

import type { Gap } from '../types/ai-review-panel.types';
import { findInsertedBlocks, findSentenceRange } from '../utils/find-text';

const INSERTED_ATTRIBUTE = 'data-review-inserted';

interface UseGapHighlightParams {
  containerRef: RefObject<HTMLElement | null>;
  content: string;
  gaps: Gap[];
  detailGapId?: number;
  hoveredGapId?: number;
}

export const useGapHighlight = ({
  containerRef,
  content,
  gaps,
  detailGapId,
  hoveredGapId,
}: UseGapHighlightParams) => {
  const rangesRef = useRef(new Map<number, Range>());
  const insertedBlocksRef = useRef(new Map<number, HTMLElement>());

  useLayoutEffect(() => {
    const editor =
      containerRef.current?.querySelector<HTMLElement>('[contenteditable]');
    if (!editor || gaps.length === 0) return;

    const ranges = rangesRef.current;
    const firstInsertedBlocks = insertedBlocksRef.current;
    const rangesByName = new Map<string, Range[]>();
    const insertedBlocks: HTMLElement[] = [];
    const detailGap = gaps.find(({ findingId }) => findingId === detailGapId);
    const isDimming = detailGap !== undefined && detailGap.status !== 'applied';

    gaps.forEach((gap) => {
      const range = findSentenceRange(editor, gap.anchorText, gap.sectionLabel);

      if (gap.status === 'applied') {
        const blocks = findInsertedBlocks(editor, gap.appliedText ?? '', range);
        blocks.forEach((block, index) => {
          const position = [
            index === 0 && 'first',
            index === blocks.length - 1 && 'last',
          ].filter(Boolean);
          block.setAttribute(INSERTED_ATTRIBUTE, position.join(' '));
        });
        insertedBlocks.push(...blocks);
        if (blocks[0]) firstInsertedBlocks.set(gap.findingId, blocks[0]);
        return;
      }

      if (!range) return;
      ranges.set(gap.findingId, range);

      const isSelected =
        gap.findingId === detailGapId || gap.findingId === hoveredGapId;
      const name = isSelected
        ? `review-gap-${gap.categoryColor}-selected`
        : isDimming
          ? 'review-gap-dimmed'
          : `review-gap-${gap.categoryColor}`;
      rangesByName.set(name, [...(rangesByName.get(name) ?? []), range]);
    });

    if ('highlights' in CSS) {
      rangesByName.forEach((sentences, name) =>
        CSS.highlights.set(name, new Highlight(...sentences)),
      );
    }

    return () => {
      ranges.clear();
      firstInsertedBlocks.clear();
      insertedBlocks.forEach((block) =>
        block.removeAttribute(INSERTED_ATTRIBUTE),
      );
      if ('highlights' in CSS) {
        rangesByName.forEach((_, name) => CSS.highlights.delete(name));
      }
    };
  }, [containerRef, content, gaps, detailGapId, hoveredGapId]);

  return { rangesRef, insertedBlocksRef };
};
