import EmptyState from '@shared/components/empty-state/empty-state';

import type {
  Gap,
  ReviewStatus,
  ReviewTab,
} from '../../types/ai-review-panel.types';
import GapCard from './gap-card/gap-card';
import GapCardSkeleton from './gap-card-skeleton/gap-card-skeleton';
import ReviewTabs from './review-tabs/review-tabs';

import * as styles from './gap-list.css';

const EMPTY_STATE = {
  intro: {
    icon: 'ai_symbol',
    title: 'AI에게 검토받아 보세요',
    description:
      '글을 300자 이상 쓰고 문서 아래 [검토하기]를 누르면,\nAI가 빈틈을 찾아 질문해요.',
  },
  noGap: {
    icon: 'search',
    title: '빈틈을 찾지 못했어요',
    description:
      '지금 글에서는 빈틈을 찾지 못했어요.\n글을 고치거나 더 쓴 뒤 다시 검토해 보세요.',
  },
  noFilledGap: {
    icon: 'info',
    title: '아직 채운 빈틈이 없어요',
    description: '남은 빈틈을 채워보세요.',
  },
  allDone: {
    icon: 'ic_success',
    color: 'brand',
    title: '빈틈을 모두 반영했어요',
    description: '검토를 종료하고 반영된 글을 확인해 보세요.',
  },
  failed: {
    icon: 'error',
    color: 'danger',
    title: '검토하지 못했어요',
    description:
      '네트워크나 AI 오류로 검토가 멈췄어요.\n잠시 후에 다시 시도 해 주세요.',
  },
} as const;

interface GapListProps {
  reviewStatus: ReviewStatus;
  gaps: Gap[];
  selectedTab: ReviewTab;
  hoveredGapId?: number;
  onTabChange: (tab: ReviewTab) => void;
  onOpenGap: (gap: Gap) => void;
}

const GapList = ({
  reviewStatus,
  gaps,
  selectedTab,
  hoveredGapId,
  onTabChange,
  onOpenGap,
}: GapListProps) => {
  const isReviewing = reviewStatus === 'reviewing';

  const remainingGaps = gaps.filter(({ status }) => status !== 'applied');
  const filledGaps = gaps.filter(({ status }) => status === 'applied');
  const visibleGaps = selectedTab === 'remaining' ? remainingGaps : filledGaps;

  const getEmptyState = () => {
    if (remainingGaps.length > 0) return EMPTY_STATE.noFilledGap;
    if (filledGaps.length > 0) return EMPTY_STATE.allDone;
    if (reviewStatus === 'failed') return EMPTY_STATE.failed;
    if (reviewStatus === 'completed') return EMPTY_STATE.noGap;
    return EMPTY_STATE.intro;
  };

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
      {isReviewing || visibleGaps.length > 0 ? (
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
                isDimmed={
                  hoveredGapId !== undefined && hoveredGapId !== gap.findingId
                }
                onClick={() => onOpenGap(gap)}
              />
            ))
          )}
        </div>
      ) : (
        <EmptyState {...getEmptyState()} />
      )}
    </div>
  );
};

export default GapList;
