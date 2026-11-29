import type { ComponentPropsWithoutRef } from 'react';

import { Icon, type IconName } from '@cds/icon';

import Tooltip from '../tooltip/tooltip';

import * as styles from './icon-button.css';

const ICON_SIZE = { sm: 16, md: 20, lg: 24 } as const;

export interface IconButtonProps extends Omit<
  ComponentPropsWithoutRef<'button'>,
  'className'
> {
  icon: IconName;
  label: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'ghost' | 'subtle';
  isSelected?: boolean;
}

const IconButton = ({
  icon,
  label,
  size = 'sm',
  variant = 'ghost',
  isSelected,
  ...props
}: IconButtonProps) => {
  return (
    <div className={styles.container}>
      <button
        type="button"
        className={styles.button({ size, variant })}
        aria-label={label}
        aria-pressed={isSelected}
        {...props}
      >
        <Icon name={icon} size={ICON_SIZE[size]} style={{ color: 'inherit' }} />
      </button>
      <div className={styles.tooltip} aria-hidden>
        <Tooltip title={label} />
      </div>
    </div>
  );
};

export default IconButton;
