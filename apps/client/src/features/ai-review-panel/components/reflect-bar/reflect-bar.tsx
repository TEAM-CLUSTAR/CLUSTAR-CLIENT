import type { ReactNode } from 'react';

import { Icon } from '@cds/icon';
import { IconButton } from '@cds/ui';

import * as styles from './reflect-bar.css';

interface ReflectBarProps {
  message: string;
  onUndoReflect?: () => void;
  children: ReactNode;
}

const ReflectBar = ({ message, onUndoReflect, children }: ReflectBarProps) => {
  return (
    <div className={styles.container}>
      <Icon
        name={onUndoReflect ? 'ic_success' : 'ic_ai_symbol'}
        size={16}
        color={onUndoReflect ? 'brand' : 'primary'}
      />
      <p className={styles.message}>{message}</p>
      {onUndoReflect && (
        <IconButton icon="ic_undo" label="되돌리기" onClick={onUndoReflect} />
      )}
      <div className={styles.actions}>{children}</div>
    </div>
  );
};

export default ReflectBar;
