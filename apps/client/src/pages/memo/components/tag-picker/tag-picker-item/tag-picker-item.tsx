import { KeyboardEvent } from 'react';

import { Icon } from '@cds/icon';
import { color as colorToken } from '@cds/token/v2';

import * as styles from './tag-picker-item.css';

type DotColorKey = Extract<keyof typeof colorToken.tag, `${string}_dot`>;

const isDotColorKey = (key: string): key is DotColorKey =>
  key in colorToken.tag;

const getDotColor = (tagColor: string) => {
  const key = `${tagColor}_dot`;
  if (isDotColorKey(key)) {
    return colorToken.tag[key];
  }

  return colorToken.tag.default_dot;
};

interface TagPickerItemProps {
  name: string;
  color: string;
  hasChildren: boolean;
  isExpanded: boolean;
  isSelected: boolean;
  onClick: () => void;
  onToggleExpand: () => void;
}

const TagPickerItem = ({
  name,
  color,
  hasChildren,
  isExpanded,
  isSelected,
  onClick,
  onToggleExpand,
}: TagPickerItemProps) => {
  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onClick();
    }
  };

  const dot = (
    <span
      className={styles.dot}
      style={{ backgroundColor: getDotColor(color) }}
    />
  );

  return (
    <div
      role="option"
      aria-selected={isSelected}
      tabIndex={0}
      className={styles.row}
      onClick={onClick}
      onKeyDown={handleKeyDown}
    >
      {hasChildren && (
        <button
          type="button"
          className={styles.lead({ interactive: true })}
          aria-label={isExpanded ? `${name} 접기` : `${name} 펼치기`}
          aria-expanded={isExpanded}
          onClick={(event) => {
            event.stopPropagation();
            onToggleExpand();
          }}
        >
          {dot}
          <Icon
            name={isExpanded ? 'ic_chevron_down' : 'ic_chevron_right'}
            size={16}
            color="secondary"
            className={styles.arrow}
          />
        </button>
      )}
      {!hasChildren && (
        <span className={styles.lead({ interactive: false })}>{dot}</span>
      )}

      <p className={styles.label}>{name}</p>

      {isSelected && <Icon name="check_bold" size={18} color="brand" />}
    </div>
  );
};

export default TagPickerItem;
