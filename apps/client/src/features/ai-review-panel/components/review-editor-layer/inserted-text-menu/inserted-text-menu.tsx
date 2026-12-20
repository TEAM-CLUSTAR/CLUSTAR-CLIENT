import { useRef, useState } from 'react';

import { Icon } from '@cds/icon';
import { IconButton, Popover } from '@cds/ui';

import * as styles from './inserted-text-menu.css';

interface InsertedTextMenuProps {
  onDelete: () => void;
}

const InsertedTextMenu = ({ onDelete }: InsertedTextMenuProps) => {
  const triggerRef = useRef<HTMLDivElement>(null);
  const [isOpen, setIsOpen] = useState(false);

  const handleDelete = () => {
    setIsOpen(false);
    onDelete();
  };

  return (
    <>
      <div ref={triggerRef} className={styles.trigger}>
        <IconButton
          icon="more"
          label="더보기"
          tooltipPosition="top"
          isSelected={isOpen}
          onClick={() => setIsOpen((prev) => !prev)}
        />
      </div>
      <Popover
        open={isOpen}
        anchorRef={triggerRef}
        triggerRef={triggerRef}
        offset={{ x: -204, y: 28 }}
        onOutsideClick={() => setIsOpen(false)}
        onEscapeKeyDown={() => setIsOpen(false)}
        className={styles.menu}
      >
        <button type="button" className={styles.item} onClick={handleDelete}>
          <Icon name="ic_trash_16" size={16} color="danger" />
          삭제
        </button>
      </Popover>
    </>
  );
};

export default InsertedTextMenu;
