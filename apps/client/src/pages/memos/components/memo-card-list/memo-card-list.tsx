import { DragEvent, useState } from 'react';
import { SelectedMemoType } from '@features/ai-panel/types/ai-panel.types';

import MemoCard from '@shared/components/memo-card/memo-card';
import MemoCardGrid from '@shared/components/memo-card-grid/memo-card-grid';
import { MEMO_DRAG_DATA_FORMAT } from '@shared/constants/memo-drag-data';
import { components } from '@shared/types/schema';

import { cardContainer } from '@shared/components/memo-card/memo-card.css';

type MemoCardResponse = components['schemas']['MemoDashboardResponse'];

interface MemoCardListProps {
  cards: MemoCardResponse[];
  selectedMemoIds?: number[];
  isDraggable?: boolean;
  onClickCard: (memoId: number) => void;
  onDraggingChange?: (isDragging: boolean) => void;
}

const MemoCardList = ({
  cards,
  selectedMemoIds = [],
  isDraggable = false,
  onClickCard,
  onDraggingChange,
}: MemoCardListProps) => {
  const [draggingId, setDraggingId] = useState<number | null>(null);

  const handleDragStart =
    (memo: MemoCardResponse) => (event: DragEvent<HTMLElement>) => {
      const dragData: SelectedMemoType = {
        memoId: memo.memoId,
        title: memo.title,
      };
      event.dataTransfer.setData(
        MEMO_DRAG_DATA_FORMAT,
        JSON.stringify(dragData),
      );
      event.dataTransfer.effectAllowed = 'copy';

      const cardElement = event.currentTarget;
      const mountTarget = cardElement.parentElement ?? document.body;
      const rect = cardElement.getBoundingClientRect();
      const preview = cardElement.cloneNode(true) as HTMLElement;
      preview.style.position = 'fixed';
      preview.style.top = '-9999px';
      preview.style.left = '-9999px';
      preview.style.width = `${rect.width}px`;
      preview.style.height = `${rect.height}px`;
      preview.style.pointerEvents = 'none';
      preview.setAttribute('aria-hidden', 'true');
      preview.className = cardContainer({
        isSelected: selectedMemoIds.includes(memo.memoId),
        isDragging: true,
      });
      mountTarget.appendChild(preview);

      event.dataTransfer.setDragImage(
        preview,
        event.clientX - rect.left,
        event.clientY - rect.top,
      );

      setTimeout(() => {
        if (preview.parentNode === mountTarget)
          mountTarget.removeChild(preview);
      }, 0);

      setDraggingId(memo.memoId);
      onDraggingChange?.(true);
    };

  const handleDragEnd = () => {
    setDraggingId(null);
    onDraggingChange?.(false);
  };

  return (
    <MemoCardGrid>
      {cards.map((card) => (
        <MemoCard
          key={card.memoId}
          memo={card}
          isSelected={selectedMemoIds.includes(card.memoId)}
          isDragging={draggingId === card.memoId}
          draggable={isDraggable}
          onDragStart={handleDragStart(card)}
          onDragEnd={handleDragEnd}
          onClick={() => onClickCard(card.memoId)}
        />
      ))}
    </MemoCardGrid>
  );
};

export default MemoCardList;
