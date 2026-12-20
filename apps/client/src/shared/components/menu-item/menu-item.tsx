import { ButtonHTMLAttributes } from 'react';

import { Icon, IconName } from '@cds/icon';

import * as styles from './menu-item.css';

interface MenuItemProps extends Pick<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'onClick' | 'disabled'
> {
  iconName: IconName;
  isExpanded?: boolean;
  content?: string;
  isSelected?: boolean;
  size?: 'sm' | 'lg';
}

const MenuItem = ({
  iconName,
  content,
  isSelected,
  isExpanded,
  size = 'lg',
  ...props
}: MenuItemProps) => {
  return (
    <button
      {...props}
      type="button"
      aria-expanded={isExpanded}
      className={styles.container({ isSelected })}
    >
      <Icon name={iconName} size={size === 'lg' ? 32 : 24} />
      {content != null && (
        <span className={styles.text({ size, isSelected })}>{content}</span>
      )}
      {isExpanded !== undefined && (
        <div className={styles.chevronContainer}>
          <Icon
            name="ic_chevron_down"
            size={20}
            color="secondary"
            className={styles.chevron}
          />
        </div>
      )}
    </button>
  );
};

export default MenuItem;
