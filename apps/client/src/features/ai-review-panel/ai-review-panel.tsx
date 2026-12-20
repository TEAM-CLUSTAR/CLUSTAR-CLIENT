import { useState } from 'react';

import { Icon } from '@cds/icon';

import Callout from '@shared/components/callout/callout';

import GapDetailHeader from './components/gap-detail/gap-detail-header/gap-detail-header';
import ReviewChat from './components/gap-detail/review-chat/review-chat';
import GapList from './components/gap-list/gap-list';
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
  selectedGapId?: number;
  isDetailOpen: boolean;
  hoveredGapId?: number;
  onSelectGap: (findingId?: number) => void;
  onCloseDetail: () => void;
  onStopReview?: () => void;
  onSubmitAnswer: (findingId: number, content: string) => Promise<void>;
  onStopAnswer?: (findingId: number) => void;
  onRetryQuestion?: (findingId: number) => void;
  onReflect: (findingId: number) => void;
  onCancelReflect: (findingId: number) => void;
  onInsert: (findingId: number) => void;
  onUndoReflect?: (findingId: number) => void;
}

const AiReviewPanel = ({
  reviewStatus,
  gaps,
  selectedGapId,
  isDetailOpen,
  hoveredGapId,
  onSelectGap,
  onCloseDetail,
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
  const [drafts, setDrafts] = useState<Record<number, string>>({});

  const isReviewing = reviewStatus === 'reviewing';

  const remainingGaps = gaps.filter(({ status }) => status !== 'applied');

  const selectedIndex = gaps.findIndex(
    ({ findingId }) => findingId === selectedGapId,
  );
  const selectedGap = isReviewing ? undefined : gaps[selectedIndex];
  const detailGap = isDetailOpen ? selectedGap : undefined;
  const reflectGap =
    selectedGap?.status === 'applied' && remainingGaps.length > 0
      ? selectedGap
      : detailGap;
  const draft = (detailGap && drafts[detailGap.findingId]) ?? '';
  const canAnswer =
    detailGap !== undefined &&
    ['open', 'reading', 'answering', 'refineFailed'].includes(detailGap.status);

  const handleOpenNextGap = () => {
    const nextGap =
      gaps
        .slice(selectedIndex + 1)
        .find(({ status }) => status !== 'applied') ?? remainingGaps[0];

    if (!nextGap) setSelectedTab('remaining');
    onSelectGap(nextGap?.findingId);
  };

  const handleSubmit = async () => {
    if (!detailGap) return;

    const { findingId } = detailGap;
    setDrafts((prev) => ({ ...prev, [findingId]: '' }));

    try {
      await onSubmitAnswer(findingId, draft.trim());
    } catch {
      setDrafts((prev) => ({ ...prev, [findingId]: draft }));
    }
  };

  return (
    <aside className={styles.container}>
      <header className={styles.header}>
        <Icon name="ai_symbol" size={20} color="primary" />
        <h2 className={styles.title}>채팅</h2>
        {!isReviewing && remainingGaps.length > 0 && (
          <span className={styles.remainingCount}>{remainingGaps.length}</span>
        )}
      </header>

      {detailGap ? (
        <>
          <GapDetailHeader
            key={`${detailGap.findingId}-${detailGap.messages.length > 0}`}
            gap={detailGap}
            currentPage={selectedIndex + 1}
            totalPages={gaps.length}
            onBackToList={onCloseDetail}
            onPageChange={(page) => onSelectGap(gaps[page - 1].findingId)}
          />
          <ReviewChat
            gap={detailGap}
            onRetryQuestion={() => onRetryQuestion?.(detailGap.findingId)}
          />
        </>
      ) : (
        <GapList
          reviewStatus={reviewStatus}
          gaps={gaps}
          selectedTab={selectedTab}
          hoveredGapId={hoveredGapId}
          onTabChange={setSelectedTab}
          onOpenGap={(gap) => onSelectGap(gap.findingId)}
        />
      )}

      <div className={styles.footer}>
        {reviewStatus === 'ended' && (
          <Callout
            variant="info"
            icon={<Icon name="ic_success" size={20} color="brand" />}
            description="검토를 마쳤어요. 반영한 문장이 본문에 들어갔으니 확인해 보세요."
          />
        )}
        {isReviewing && (
          <ReflectBar status="reviewing" onCancel={onStopReview} />
        )}
        {detailGap?.status === 'refineFailed' && (
          <Callout
            variant="danger"
            icon={<Icon name="error" size={20} color="danger" />}
            description="문장을 다듬지 못했어요. 잠시 후 다시 시도해 주세요."
            actionLabel="다시 시도"
            onClick={() => onReflect(detailGap.findingId)}
          />
        )}
        {detailGap?.status === 'insertFailed' && (
          <Callout
            variant="danger"
            icon={<Icon name="error" size={20} color="danger" />}
            description="문서에 넣지 못했어요. 다시 시도해 주세요."
            actionLabel="다시 시도"
            onClick={() => onInsert(detailGap.findingId)}
          />
        )}
        {reflectGap && (
          <ReflectBar
            status={reflectGap.status}
            isInsertDisabled={!reflectGap.refinedText?.trim()}
            onCancel={() => onCancelReflect(reflectGap.findingId)}
            onReflect={() => onReflect(reflectGap.findingId)}
            onInsert={() => onInsert(reflectGap.findingId)}
            onUndoReflect={() => onUndoReflect?.(reflectGap.findingId)}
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
          disabled={!canAnswer}
          onChange={(value) =>
            detailGap &&
            setDrafts((prev) => ({ ...prev, [detailGap.findingId]: value }))
          }
          onSubmit={handleSubmit}
          onStop={() => detailGap && onStopAnswer?.(detailGap.findingId)}
        />
      </div>
    </aside>
  );
};

export default AiReviewPanel;
