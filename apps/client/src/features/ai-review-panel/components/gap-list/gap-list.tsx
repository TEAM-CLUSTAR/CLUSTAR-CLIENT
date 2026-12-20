import type {
  Gap,
  ReviewStatus,
  ReviewTab,
} from '../../types/ai-review-panel.types';
import GapCard from './gap-card/gap-card';
import GapCardSkeleton from './gap-card-skeleton/gap-card-skeleton';
import ReviewTabs from './review-tabs/review-tabs';

import * as styles from './gap-list.css';

interface GapListProps {
  reviewStatus: ReviewStatus;
  gaps: Gap[];
  selectedTab: ReviewTab;
  onTabChange: (tab: ReviewTab) => void;
  onOpenGap: (gap: Gap) => void;
}

const GapList = ({
  reviewStatus,
  gaps,
  selectedTab,
  onTabChange,
  onOpenGap,
}: GapListProps) => {
  const isReviewing = reviewStatus === 'reviewing';

  const remainingGaps = gaps.filter(({ status }) => status !== 'applied');
  const filledGaps = gaps.filter(({ status }) => status === 'applied');
  const visibleGaps = selectedTab === 'remaining' ? remainingGaps : filledGaps;

  return (
    <div className={styles.container}>
      {(isReviewing || gaps.length > 0) && (
        <ReviewTabs
          selectedTab={selectedTab}
          onTabChange={onTabChange}
          remainingCount={isReviewing ? undefined : remainingGaps.length}
          filledCount={isReviewing ? undefined : filledGaps.length}
        />
      )}
      <div className={styles.list}>
        {isReviewing ? (
          <>
            <GapCardSkeleton />
            <GapCardSkeleton />
            <GapCardSkeleton />
          </>
        ) : (
          visibleGaps.map((gap) => (
            <GapCard
              key={gap.findingId}
              gap={gap}
              onClick={() => onOpenGap(gap)}
            />
          ))
        )}
      </div>
      <h1> 빈화면데스요!</h1>
    </div>
  );
};

export default GapList;
