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
  tooltipPosition?: 'top' | 'bottom';
}

const IconButton = ({
  icon,
  label,
  size = 'sm',
  variant = 'ghost',
  isSelected,
  tooltipPosition = 'bottom',
  ...props
}: IconButtonProps) => {
  return (
    <Tooltip text={label} position={tooltipPosition}>
      <button
        type="button"
        className={styles.button({ size, variant })}
        aria-label={label}
        aria-pressed={isSelected}
        {...props}
      >
        <Icon name={icon} size={ICON_SIZE[size]} style={{ color: 'inherit' }} />
      </button>
    </Tooltip>
  );
};

export default IconButton;
