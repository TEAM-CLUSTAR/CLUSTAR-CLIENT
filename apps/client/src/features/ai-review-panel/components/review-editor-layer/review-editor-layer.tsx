import { MouseEvent, ReactNode, useRef, useState } from 'react';

import { IconButton, Tooltip } from '@cds/ui';

import ConfirmModal from '@shared/components/confirm-modal/confirm-modal';

import { useGapHighlight } from '../../hooks/use-gap-highlight';
import { useOverlayPosition } from '../../hooks/use-overlay-position';
import type { Gap } from '../../types/ai-review-panel.types';
import RefinePreview from './refine-preview/refine-preview';

import * as styles from './review-editor-layer.css';

interface ReviewEditorLayerProps {
  children: ReactNode;
  content: string;
  gaps: Gap[];
  detailGapId?: number;
  hoveredGapId?: number;
  onHoverGap: (findingId?: number) => void;
  onOpenGap: (findingId: number) => void;
  onChangeRefinedText: (findingId: number, refinedText: string) => void;
  onCancelReflect: (findingId: number) => void;
  onUndoReflect?: (findingId: number) => void;
}

const ReviewEditorLayer = ({
  children,
  content,
  gaps,
  detailGapId,
  hoveredGapId,
  onHoverGap,
  onOpenGap,
  onChangeRefinedText,
  onCancelReflect,
  onUndoReflect,
}: ReviewEditorLayerProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [deletingGapId, setDeletingGapId] = useState<number>();
  const [tooltip, setTooltip] = useState<{ top: number; left: number }>();
  const { rangesRef, insertedBlocksRef } = useGapHighlight({
    containerRef,
    content,
    gaps,
    detailGapId,
    hoveredGapId,
  });

  const detailGap = gaps.find(({ findingId }) => findingId === detailGapId);
  const previewGap =
    detailGap?.refinedText === undefined ? undefined : detailGap;

  const { previewRef, deleteButtonsRef } = useOverlayPosition({
    containerRef,
    rangesRef,
    insertedBlocksRef,
    content,
    gaps,
    previewGapId: previewGap?.findingId,
  });

  const findGapAt = ({ clientX, clientY, target }: MouseEvent) => {
    if (!(target as Element).closest('[contenteditable]')) return undefined;

    for (const [findingId, range] of rangesRef.current) {
      const isInside = Array.from(range.getClientRects()).some(
        ({ left, right, top, bottom }) =>
          clientX >= left &&
          clientX <= right &&
          clientY >= top &&
          clientY <= bottom,
      );
      if (isInside) return findingId;
    }
  };

  const handleMouseMove = (e: MouseEvent) => {
    const findingId = findGapAt(e);
    const container = containerRef.current;
    if (findingId === hoveredGapId || !container) return;

    onHoverGap(findingId);

    const sentence =
      findingId === undefined || findingId === detailGapId
        ? undefined
        : rangesRef.current.get(findingId)?.getClientRects()[0];
    const { top, left } = container.getBoundingClientRect();
    setTooltip(
      sentence && { top: sentence.top - top, left: sentence.left - left },
    );
  };

  const handleMouseLeave = () => {
    onHoverGap(undefined);
    setTooltip(undefined);
  };

  const handleClick = (e: MouseEvent) => {
    const findingId = findGapAt(e);
    if (
      findingId === undefined ||
      findingId === detailGapId ||
      !window.getSelection()?.isCollapsed
    ) {
      return;
    }

    setTooltip(undefined);
    onOpenGap(findingId);
  };

  return (
    <div
      ref={containerRef}
      className={`${styles.container} ${tooltip ? styles.hovering : ''}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
    >
      {children}
      {gaps
        .filter(({ status }) => status === 'applied')
        .map(({ findingId }) => (
          <div
            key={findingId}
            ref={(button) => {
              if (button) deleteButtonsRef.current.set(findingId, button);
              else deleteButtonsRef.current.delete(findingId);
            }}
            className={styles.deleteButton}
          >
            <IconButton
              icon="ic_delete"
              label="삭제"
              onClick={() => setDeletingGapId(findingId)}
            />
          </div>
        ))}
      <ConfirmModal
        open={deletingGapId !== undefined}
        onOpenChange={() => setDeletingGapId(undefined)}
        title="넣은 문장을 삭제할까요?"
        description={
          '삭제하면 이 빈틈은 다시 채우지 않은 빈틈이 돼요.\n대화는 남아 있어서 다시 반영할 수 있어요.'
        }
        type="danger"
        hasSecondary
        confirmLabel="삭제"
        onConfirm={() => {
          if (deletingGapId !== undefined) onUndoReflect?.(deletingGapId);
        }}
      />
      {previewGap?.refinedText !== undefined && (
        <div ref={previewRef} className={styles.preview}>
          <RefinePreview
            key={previewGap.findingId}
            refinedText={previewGap.refinedText}
            rawText={previewGap.rawText ?? ''}
            onChange={(refinedText) =>
              onChangeRefinedText(previewGap.findingId, refinedText)
            }
            onClose={() => onCancelReflect(previewGap.findingId)}
          />
        </div>
      )}
      {tooltip && (
        <div className={styles.tooltip} style={tooltip}>
          <Tooltip text="채팅 시작하기" align="start" isOpen />
        </div>
      )}
    </div>
  );
};

export default ReviewEditorLayer;
