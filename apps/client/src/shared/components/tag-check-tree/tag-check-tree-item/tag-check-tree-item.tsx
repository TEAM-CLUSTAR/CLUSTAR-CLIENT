import { useEffect, useRef } from 'react';

import { Icon } from '@cds/icon';

import * as styles from './tag-check-tree-item.css';

interface TagCheckTreeItemProps {
  name: string;
  hasChildren: boolean;
  isExpanded: boolean;
  isChecked: boolean;
  isRevealed: boolean;
  onToggle: () => void;
  onToggleExpand: () => void;
}

const TagCheckTreeItem = ({
  name,
  hasChildren,
  isExpanded,
  isChecked,
  isRevealed,
  onToggle,
  onToggleExpand,
}: TagCheckTreeItemProps) => {
  const rowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isRevealed) {
      rowRef.current?.scrollIntoView({ block: 'nearest' });
    }
  }, [isRevealed]);

  return (
    <div ref={rowRef} className={styles.row}>
      {hasChildren && (
        <button
          type="button"
          className={styles.expandButton({ isExpanded })}
          onClick={onToggleExpand}
          aria-label={isExpanded ? '하위 태그 접기' : '하위 태그 펼치기'}
        >
          <Icon
            name="ic_chevron_down"
            size={20}
            color={isExpanded ? 'secondary' : 'disabled'}
            className={styles.chevronButton({ isExpanded })}
          />
        </button>
      )}

      <button
        type="button"
        className={styles.content}
        onClick={onToggle}
        aria-pressed={isChecked}
      >
        <Icon
          name={isChecked ? 'ic_checkbox_on' : 'ic_checkbox_off'}
          size={24}
          color="secondary"
          className={styles.checkboxBox}
        />
        <span className={styles.tagName}>{name}</span>
      </button>
    </div>
  );
};

export default TagCheckTreeItem;
