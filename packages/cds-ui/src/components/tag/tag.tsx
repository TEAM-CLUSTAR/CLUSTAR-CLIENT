import { Icon } from '@cds/icon';

import * as styles from './tag.css';

export const TAG_COLORS = [
  'grey',
  'rose',
  'orange',
  'amber',
  'lime',
  'green',
  'teal',
  'cyan',
  'sky',
  'violet',
  'magenta',
  'none',
] as const;

export interface TagProps {
  text: string;
  color?: string;
  size?: 'sm' | 'md';
  onRemove?: () => void;
}

const Tag = ({ text, color = 'grey', size = 'sm', onRemove }: TagProps) => {
  const colorName = TAG_COLORS.find((name) => name === color) ?? 'none';

  return (
    <div
      className={styles.container({
        size,
        color: colorName,
        removable: !!onRemove,
      })}
    >
      <p className={styles.text}>{text}</p>
      {onRemove && (
        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            onRemove();
          }}
          aria-label="태그 삭제"
        >
          <Icon
            name="ic_remove"
            className={styles.removeIcon({ size })}
            style={{ color: 'inherit' }}
          />
        </button>
      )}
    </div>
  );
};

export default Tag;
