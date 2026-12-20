import { useState } from 'react';

import { Icon } from '@cds/icon';
import { InlineBanner } from '@cds/ui';

import GapDetailHeader from './components/gap-detail/gap-detail-header/gap-detail-header';
import ReviewChat from './components/gap-detail/review-chat/review-chat';
import GapCard from './components/gap-list/gap-card/gap-card';
import GapCardSkeleton from './components/gap-list/gap-card-skeleton/gap-card-skeleton';
import ReviewTabs from './components/gap-list/review-tabs/review-tabs';
import ReflectBar from './components/reflect-bar/reflect-bar';
import ReviewPromptInput from './components/review-prompt-input/review-prompt-input';
import type {
  Gap,
  ReviewStatus,
  ReviewTab,
} from './types/ai-review-panel.types';

import * as styles from './ai-review-panel.css';

interface AiReviewPanelProps {
  reviewStatus: ReviewStatus;
  gaps: Gap[];
  onStopReview: () => void;
  onSubmitAnswer: (findingId: number, content: string) => void;
  onStopAnswer: (findingId: number) => void;
  onRetryQuestion: (findingId: number) => void;
  onReflect: (findingId: number) => void;
  onCancelReflect: (findingId: number) => void;
  onInsert: (findingId: number) => void;
  onUndoReflect: (findingId: number) => void;
}

const AiReviewPanel = ({
  reviewStatus,
  gaps,
  onStopReview,
  onSubmitAnswer,
  onStopAnswer,
  onRetryQuestion,
  onReflect,
  onCancelReflect,
  onInsert,
  onUndoReflect,
}: AiReviewPanelProps) => {
  const [selectedTab, setSelectedTab] = useState<ReviewTab>('remaining');
  const [selectedGapId, setSelectedGapId] = useState<number>();
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(true);
  const [drafts, setDrafts] = useState<Record<number, string>>({});

  const isReviewing = reviewStatus === 'reviewing';
  const hasGaps = reviewStatus === 'completed' && gaps.length > 0;

  const remainingGaps = gaps.filter(({ status }) => status !== 'applied');
  const filledGaps = gaps.filter(({ status }) => status === 'applied');
  const visibleGaps = selectedTab === 'remaining' ? remainingGaps : filledGaps;

  const selectedIndex = gaps.findIndex(
    ({ findingId }) => findingId === selectedGapId,
  );
  const selectedGap = hasGaps ? gaps[selectedIndex] : undefined;
  const detailGap = isDetailOpen ? selectedGap : undefined;
  const reflectGap =
    selectedGap?.status === 'applied' ? selectedGap : detailGap;
  const draft = (detailGap && drafts[detailGap.findingId]) ?? '';

  const handleOpenGap = (gap: Gap) => {
    setSelectedGapId(gap.findingId);
    setIsDetailOpen(true);
    setIsExpanded(gap.messages.length === 0);
  };

  const handleOpenNextGap = () => {
    const nextGap =
      remainingGaps.find((gap) => gaps.indexOf(gap) > selectedIndex) ??
      remainingGaps[0];

    if (nextGap) {
      handleOpenGap(nextGap);
    } else {
      setSelectedTab('remaining');
      setSelectedGapId(undefined);
    }
  };

  const handleSubmit = () => {
    if (!detailGap) return;

    onSubmitAnswer(detailGap.findingId, draft.trim());
    setDrafts((prev) => ({ ...prev, [detailGap.findingId]: '' }));
    setIsExpanded(false);
  };

  return (
    <aside className={styles.container}>
      <header className={styles.header}>
        <Icon name="ic_ai_symbol" size={20} color="primary" />
        <h2 className={styles.title}>채팅</h2>
        {hasGaps && remainingGaps.length > 0 && (
          <span className={styles.remainingCount}>{remainingGaps.length}</span>
        )}
      </header>

      {detailGap ? (
        <>
          <GapDetailHeader
            gap={detailGap}
            isExpanded={isExpanded}
            currentPage={selectedIndex + 1}
            totalPages={gaps.length}
            onBackToList={() => setIsDetailOpen(false)}
            onPageChange={(page) => handleOpenGap(gaps[page - 1])}
            onToggleExpand={() => setIsExpanded((prev) => !prev)}
          />
          <ReviewChat
            gap={detailGap}
            onRetryQuestion={() => onRetryQuestion(detailGap.findingId)}
          />
        </>
      ) : (
        <div className={styles.listContent}>
          {(isReviewing || hasGaps) && (
            <ReviewTabs
              selectedTab={selectedTab}
              onTabChange={setSelectedTab}
              remainingCount={hasGaps ? remainingGaps.length : undefined}
              filledCount={hasGaps ? filledGaps.length : undefined}
            />
          )}
          <div className={styles.list}>
            {isReviewing && (
              <>
                <GapCardSkeleton />
                <GapCardSkeleton />
                <GapCardSkeleton />
              </>
            )}
            {hasGaps &&
              visibleGaps.map((gap) => (
                <GapCard
                  key={gap.findingId}
                  gap={gap}
                  onClick={() => handleOpenGap(gap)}
                />
              ))}
          </div>
          <h1> 빈화면데스요!</h1>
        </div>
      )}

      <div className={styles.footer}>
        {reviewStatus === 'ended' && (
          <InlineBanner
            type="success"
            message="검토를 마쳤어요. 반영한 문장이 본문에 들어갔으니 확인해 보세요."
          />
        )}
        {isReviewing && (
          <ReflectBar status="reviewing" onCancel={onStopReview} />
        )}
        {detailGap?.status === 'refineFailed' && (
          <InlineBanner
            type="error"
            message="문장을 다듬지 못했어요. 잠시 후 다시 시도해 주세요."
            action={{
              text: '다시 시도',
              onClick: () => onReflect(detailGap.findingId),
            }}
          />
        )}
        {detailGap?.status === 'insertFailed' && (
          <InlineBanner
            type="error"
            message="문서에 넣지 못했어요. 다시 시도해 주세요."
            action={{
              text: '다시 시도',
              onClick: () => onInsert(detailGap.findingId),
            }}
          />
        )}
        {reflectGap && (
          <ReflectBar
            status={reflectGap.status}
            onCancel={() => onCancelReflect(reflectGap.findingId)}
            onReflect={() => onReflect(reflectGap.findingId)}
            onInsert={() => onInsert(reflectGap.findingId)}
            onUndoReflect={() => onUndoReflect(reflectGap.findingId)}
            onNextGap={handleOpenNextGap}
          />
        )}
        <ReviewPromptInput
          value={draft}
          placeholder={
            detailGap?.messages.length
              ? '이어서 생각나는 대로 적어 주세요.'
              : '떠오르는 대로 적어 주세요. 정리되지 않아도 괜찮아요.'
          }
          isGenerating={detailGap?.status === 'reading'}
          disabled={!detailGap || detailGap.status === 'questionFailed'}
          onChange={(value) =>
            detailGap &&
            setDrafts((prev) => ({ ...prev, [detailGap.findingId]: value }))
          }
          onSubmit={handleSubmit}
          onStop={() => detailGap && onStopAnswer(detailGap.findingId)}
        />
      </div>
    </aside>
  );
};

export default AiReviewPanel;
