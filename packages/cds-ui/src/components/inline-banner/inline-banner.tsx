import { Icon } from '@cds/icon';

import IconButton from '../icon-button/icon-button';

import * as styles from './inline-banner.css';

const BANNER_ICON = {
  info: { name: 'ic_info', color: 'brand' },
  success: { name: 'ic_success', color: 'brand' },
  warning: { name: 'ic_warning', color: 'warning' },
  error: { name: 'ic_error', color: 'danger' },
} as const;

export interface InlineBannerProps {
  type?: 'info' | 'success' | 'warning' | 'error';
  message: string;
  action?: { text: string; onClick: () => void };
  onClose?: () => void;
}

const InlineBanner = ({
  type = 'info',
  message,
  action,
  onClose,
}: InlineBannerProps) => {
  return (
    <div className={styles.container({ type })}>
      <Icon {...BANNER_ICON[type]} size={20} />
      <p className={styles.message}>{message}</p>
      {action && (
        <button
          type="button"
          className={styles.action}
          onClick={action.onClick}
        >
          {action.text}
        </button>
      )}
      {onClose && (
        <IconButton icon="ic_delete" label="닫기" onClick={onClose} />
      )}
    </div>
  );
};

export default InlineBanner;
