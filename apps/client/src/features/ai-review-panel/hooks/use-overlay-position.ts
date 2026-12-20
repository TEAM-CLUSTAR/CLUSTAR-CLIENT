import { type RefObject, useLayoutEffect, useRef } from 'react';

import type { Gap } from '../types/ai-review-panel.types';

interface UseOverlayPositionParams {
  containerRef: RefObject<HTMLElement | null>;
  rangesRef: RefObject<Map<number, Range>>;
  insertedBlocksRef: RefObject<Map<number, HTMLElement>>;
  content: string;
  gaps: Gap[];
  previewGapId?: number;
}

export const useOverlayPosition = ({
  containerRef,
  rangesRef,
  insertedBlocksRef,
  content,
  gaps,
  previewGapId,
}: UseOverlayPositionParams) => {
  const previewRef = useRef<HTMLDivElement>(null);
  const deleteButtonsRef = useRef(new Map<number, HTMLElement>());

  useLayoutEffect(() => {
    const container = containerRef.current;
    const preview = previewRef.current;
    const editor = container?.querySelector<HTMLElement>('[contenteditable]');
    if (!container || !preview || !editor || previewGapId === undefined) return;

    const sentence = rangesRef.current.get(previewGapId);
    const block =
      Array.from(editor.children).find(
        (child) => sentence && child.contains(sentence.endContainer),
      ) ?? editor.lastElementChild;
    if (!(block instanceof HTMLElement)) return;

    const place = () => {
      block.style.marginBottom = `${preview.offsetHeight}px`;
      const top =
        block.getBoundingClientRect().bottom -
        container.getBoundingClientRect().top;
      preview.style.top = `${top}px`;
    };
    place();
    preview.scrollIntoView({ block: 'nearest' });

    const observer = new ResizeObserver(place);
    observer.observe(preview);
    observer.observe(editor);

    return () => {
      observer.disconnect();
      block.style.marginBottom = '';
    };
  }, [containerRef, rangesRef, content, previewGapId]);

  useLayoutEffect(() => {
    const container = containerRef.current;
    const editor = container?.querySelector<HTMLElement>('[contenteditable]');
    if (!container || !editor || gaps.length === 0) return;

    const place = () => {
      const { top } = container.getBoundingClientRect();
      deleteButtonsRef.current.forEach((button, findingId) => {
        const block = insertedBlocksRef.current.get(findingId);
        button.style.display = block ? '' : 'none';
        if (block) {
          button.style.top = `${block.getBoundingClientRect().top - top}px`;
        }
      });
    };
    place();

    const observer = new ResizeObserver(place);
    observer.observe(editor);

    return () => observer.disconnect();
  }, [containerRef, insertedBlocksRef, content, gaps, previewGapId]);

  return { previewRef, deleteButtonsRef };
};
