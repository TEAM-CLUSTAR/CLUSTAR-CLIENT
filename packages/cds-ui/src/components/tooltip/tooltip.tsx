import type { ReactNode } from 'react';

import * as styles from './tooltip.css';

interface TooltipProps {
  text: string;
  position?: 'top' | 'bottom' | 'left' | 'right';
  align?: 'center' | 'start' | 'end';
  disabled?: boolean;
  isOpen?: boolean;
  children?: ReactNode;
}

const Tooltip = ({
  text,
  position = 'top',
  align = 'center',
  disabled = false,
  isOpen = false,
  children,
}: TooltipProps) => {
  return (
    <div className={styles.container}>
      {children}
      {!disabled && (
        <div className={styles.bubble({ position, align, isOpen })} aria-hidden>
          {text}
        </div>
      )}
    </div>
  );
};

export default Tooltip;
