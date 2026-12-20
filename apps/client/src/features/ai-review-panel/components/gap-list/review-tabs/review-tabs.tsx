import type { ReviewTab } from '../../../types/ai-review-panel.types';

import * as styles from './review-tabs.css';

interface ReviewTabsProps {
  selectedTab: ReviewTab;
  onTabChange: (tab: ReviewTab) => void;
  remainingCount?: number;
  filledCount?: number;
}

const ReviewTabs = ({
  selectedTab,
  onTabChange,
  remainingCount,
  filledCount,
}: ReviewTabsProps) => {
  const tabs = [
    { id: 'remaining', label: '남은 빈틈', count: remainingCount },
    { id: 'filled', label: '채운 빈틈', count: filledCount },
  ] as const;

  return (
    <div className={styles.container}>
      {tabs.map(({ id, label, count }) => (
        <button
          key={id}
          type="button"
          className={styles.tab({ isSelected: selectedTab === id })}
          aria-pressed={selectedTab === id}
          onClick={() => onTabChange(id)}
        >
          {label}
          {count !== undefined && <span className={styles.count}>{count}</span>}
        </button>
      ))}
    </div>
  );
};

export default ReviewTabs;
