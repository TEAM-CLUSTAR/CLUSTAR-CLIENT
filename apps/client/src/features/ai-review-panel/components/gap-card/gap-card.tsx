import { Icon } from '@cds/icon';
import { Tag } from '@cds/ui';

import * as styles from './gap-card.css';

const STATUS_LABEL = {
  open: null,
  answering: '채팅 중',
  pending: '반영 대기',
  error: '오류',
  done: null,
};

interface GapCardProps {
  category: string;
  categoryColor: string;
  title: string;
  description: string;
  status: 'open' | 'answering' | 'pending' | 'error' | 'done';
  onClick: () => void;
}

const GapCard = ({
  category,
  categoryColor,
  title,
  description,
  status,
  onClick,
}: GapCardProps) => {
  const statusLabel = STATUS_LABEL[status];

  return (
    <div
      className={styles.container({ isDone: status === 'done' })}
      onClick={onClick}
    >
      <div className={styles.top}>
        <Tag text={category} color={categoryColor} size="sm" />
        <div className={styles.status}>
          {statusLabel && (
            <span
              className={styles.statusLabel({
                isPending: status === 'pending',
                isError: status === 'error',
              })}
            >
              {statusLabel}
            </span>
          )}
          <Icon name="ic_chevron_right" size={16} color="secondary" />
        </div>
      </div>
      <p className={styles.title}>{title}</p>
      <p className={styles.description}>{description}</p>
    </div>
  );
};

export default GapCard;
