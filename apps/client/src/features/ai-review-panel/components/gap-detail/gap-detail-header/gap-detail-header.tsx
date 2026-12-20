import { useState } from 'react';

import { Icon } from '@cds/icon';
import { IconButton, Tag, Tooltip } from '@cds/ui';

import type { Gap } from '../../../types/ai-review-panel.types';

import * as styles from './gap-detail-header.css';

interface GapDetailHeaderProps {
  gap: Gap;
  currentPage: number;
  totalPages: number;
  onBackToList: () => void;
  onPageChange: (page: number) => void;
}

const GapDetailHeader = ({
  gap,
  currentPage,
  totalPages,
  onBackToList,
  onPageChange,
}: GapDetailHeaderProps) => {
  const { category, categoryColor, title, reason, evidence, messages } = gap;
  const [isExpanded, setIsExpanded] = useState(messages.length === 0);

  return (
    <header className={styles.container}>
      <div className={styles.nav}>
        <button
          type="button"
          className={styles.backButton}
          onClick={onBackToList}
        >
          <Icon name="ic_arrow_left" size={16} color="secondary" />
          목록
        </button>
        <div className={styles.pager}>
          <IconButton
            icon="ic_chevron_left"
            label="이전 빈틈"
            disabled={currentPage <= 1}
            onClick={() => onPageChange(currentPage - 1)}
          />
          <p className={styles.page}>
            <span className={styles.currentPage}>{currentPage}</span>
            {` / ${totalPages}`}
          </p>
          <IconButton
            icon="ic_chevron_right"
            label="다음 빈틈"
            disabled={currentPage >= totalPages}
            onClick={() => onPageChange(currentPage + 1)}
          />
        </div>
      </div>

      <div className={styles.card({ isExpanded })}>
        <div className={styles.cardHeader}>
          <div className={styles.titleGroup}>
            <Tag text={category} color={categoryColor} size="sm" />
            <h3 className={styles.title}>{title}</h3>
          </div>
          <button
            type="button"
            className={styles.expandButton}
            aria-label="빈틈 설명"
            aria-expanded={isExpanded}
            onClick={() => setIsExpanded((prev) => !prev)}
          >
            <Icon
              name={isExpanded ? 'ic_chevron_up' : 'ic_chevron_down'}
              size={16}
              color="primary"
            />
          </button>
        </div>
        {isExpanded && <p className={styles.description}>{reason}</p>}
      </div>

      {isExpanded && (
        <div className={styles.tooltipContainer}>
          <div className={styles.tooltipTrigger}>
            <Icon name="ic_info" size={16} color="secondary" />
            <span>왜 빈틈으로 봤나요?</span>
          </div>
          <div className={styles.tooltip}>
            <Tooltip title={evidence} />
          </div>
        </div>
      )}
    </header>
  );
};

export default GapDetailHeader;
