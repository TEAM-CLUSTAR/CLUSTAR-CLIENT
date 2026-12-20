import { ReactNode } from 'react';

import * as styles from './callout.css';

interface CalloutProps {
  icon: ReactNode;
  description: string;
  variant: 'info' | 'danger';
  actionLabel?: string;
  onClick?: () => void;
}

const Callout = ({
  icon,
  description,
  variant,
  actionLabel,
  onClick,
}: CalloutProps) => {
  return (
    <div
      role={variant === 'danger' ? 'alert' : 'note'}
      className={styles.container({ variant })}
    >
      {icon}
      <p className={styles.text}>{description}</p>
      {actionLabel && (
        <button type="button" className={styles.action} onClick={onClick}>
          {actionLabel}
        </button>
      )}
    </div>
  );
};

export default Callout;
