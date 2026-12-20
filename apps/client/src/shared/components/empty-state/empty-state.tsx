import type { ReactNode } from 'react';

import { Icon, type IconName } from '@cds/icon';

import * as styles from './empty-state.css';

interface EmptyStateProps {
  icon?: IconName;
  color?: 'secondary' | 'brand' | 'danger';
  title: string;
  description: string;
  isFullHeight?: boolean;
  children?: ReactNode;
}

const EmptyState = ({
  icon,
  color = 'secondary',
  title,
  description,
  isFullHeight = false,
  children,
}: EmptyStateProps) => {
  return (
    <div className={styles.container({ isFullHeight })}>
      {icon && (
        <div className={styles.iconWrap({ color })}>
          <Icon name={icon} size={24} color={color} />
        </div>
      )}
      <div className={styles.text}>
        <p className={styles.title}>{title}</p>
        <p className={styles.description}>{description}</p>
      </div>
      {children}
    </div>
  );
};

export default EmptyState;
