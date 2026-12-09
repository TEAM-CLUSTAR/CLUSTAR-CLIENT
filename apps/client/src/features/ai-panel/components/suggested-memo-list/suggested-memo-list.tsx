import { MouseEvent, useEffect, useRef, useState } from 'react';

import { Icon } from '@cds/icon';

import type { SuggestedMemoType } from '../../types/ai-panel.types';

import * as styles from './suggested-memo-list.css';

interface SuggestedMemoListProps {
  memos: SuggestedMemoType[];
  onToggleMemo: (memo: SuggestedMemoType) => void;
  onOpenMemo?: (memo: SuggestedMemoType) => void;
}

const SuggestedMemoList = ({
  memos,
  onToggleMemo,
  onOpenMemo,
}: SuggestedMemoListProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const iconColor = isOpen ? 'brand' : 'primary';

  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (e: PointerEvent) => {
      const container = containerRef.current;
      if (!container || container.contains(e.target as Node)) return;

      setIsOpen(false);
    };

    document.addEventListener('pointerdown', handlePointerDown);

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [isOpen]);

  return (
    <div ref={containerRef} className={styles.container}>
      <button
        type="button"
        className={styles.listContainer({ isOpen })}
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
      >
        <Icon name="ic_ai" size={32} color={iconColor} />
        <span className={styles.title}>AI 추천 메모</span>
        <div className={styles.chevronButton({ isOpen })}>
          <Icon name="ic_chevron_down" size={20} color={iconColor} />
        </div>
      </button>
      <ul className={styles.itemsContainer({ isOpen })}>
        {memos.map((memo) => (
          <SuggestedMemoItem
            key={memo.memoId}
            memo={memo}
            onToggleMemo={() => onToggleMemo(memo)}
            onOpenMemo={() => onOpenMemo?.(memo)}
          />
        ))}
      </ul>
    </div>
  );
};

interface SuggestedMemoItemProps {
  memo: SuggestedMemoType;
  onToggleMemo: () => void;
  onOpenMemo: () => void;
}

const SuggestedMemoItem = ({
  memo,
  onToggleMemo,
  onOpenMemo,
}: SuggestedMemoItemProps) => {
  const { title, isSelected } = memo;
  const memoTitle = title || '제목 없음';

  const handleToggleMemo = (e: MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    onToggleMemo();
  };

  return (
    <li className={styles.itemContainer}>
      <button
        type="button"
        className={styles.openMemo}
        aria-label={`${memoTitle} 메모 열기`}
        onClick={onOpenMemo}
      >
        <Icon name="ic_memo" size={24} color="primary" />
        <span className={styles.memo}>{memoTitle}</span>
      </button>
      <button
        type="button"
        aria-label={
          isSelected
            ? `${memoTitle} 추천 메모 선택 해제`
            : `${memoTitle} 추천 메모 추가`
        }
        aria-pressed={isSelected}
        className={styles.addMemo({ isSelected })}
        onClick={handleToggleMemo}
      >
        <span>{isSelected ? '추가됨' : '추가하기'}</span>
        {isSelected ? (
          <Icon name="ic_check" size={16} color="inverse" />
        ) : (
          <Icon name="ic_plus" size={16} color="primary" />
        )}
      </button>
    </li>
  );
};

export default SuggestedMemoList;
