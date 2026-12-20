import { Icon } from '@cds/icon';
import { Tag } from '@cds/ui';

import type { Gap } from '../../../types/ai-review-panel.types';

import * as styles from './gap-card.css';

interface GapCardProps {
  gap: Gap;
  onClick: () => void;
}

const GapCard = ({ gap, onClick }: GapCardProps) => {
  const { category, categoryColor, title, reason, status } = gap;

  return (
    <div
      className={styles.container({ isDone: status === 'applied' })}
      onClick={onClick}
    >
      <div className={styles.top}>
        <Tag text={category} color={categoryColor} size="sm" />
        <div className={styles.status}>
          {(status === 'reading' ||
            status === 'answering' ||
            status === 'refining') && (
            <span className={styles.statusLabel()}>채팅 중</span>
          )}
          {status === 'previewing' && (
            <span className={styles.statusLabel({ isPending: true })}>
              반영 대기
            </span>
          )}
          {status.endsWith('Failed') && (
            <span className={styles.statusLabel({ isError: true })}>오류</span>
          )}
          <Icon name="ic_chevron_right" size={16} color="secondary" />
        </div>
      </div>
      <p className={styles.title}>{title}</p>
      <p className={styles.description}>{reason}</p>
    </div>
  );
};

export default GapCard;
