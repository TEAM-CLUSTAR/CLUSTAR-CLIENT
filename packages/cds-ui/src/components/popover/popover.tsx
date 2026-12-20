import {
  type ReactNode,
  type RefObject,
  useEffect,
  useLayoutEffect,
  useRef,
} from 'react';
import { createPortal } from 'react-dom';

import { themeClass } from '../../styles/theme.css';
import * as styles from './popover.css';

interface PopoverOffset {
  x: number;
  y: number;
}

const NO_OFFSET: PopoverOffset = { x: 0, y: 0 };

interface PopoverProps {
  open: boolean;
  anchorRef: RefObject<HTMLElement | null>;
  triggerRef?: RefObject<HTMLElement | null>;
  offset?: PopoverOffset;
  className?: string;
  onOutsideClick?: () => void;
  onEscapeKeyDown?: () => void;
  children: ReactNode;
}

const ANCHOR_END_WIDTH_PROPERTY = '--popover-anchor-end-width';

export const popoverVars = {
  anchorEndWidth: `var(${ANCHOR_END_WIDTH_PROPERTY})`,
};

const Popover = ({
  open,
  anchorRef,
  triggerRef,
  offset = NO_OFFSET,
  className,
  onOutsideClick,
  onEscapeKeyDown,
  children,
}: PopoverProps) => {
  const contentRef = useRef<HTMLDivElement>(null);
  const { x: offsetX, y: offsetY } = offset;

  useLayoutEffect(() => {
    const anchor = anchorRef.current;
    const content = contentRef.current;
    if (!open || !anchor || !content) {
      return;
    }

    let frameId = 0;
    let lastTransform = '';
    let lastAnchorEndWidth = '';

    const updatePosition = () => {
      const rect = anchor.getBoundingClientRect();

      const transform = `translate(${rect.left + offsetX}px, ${rect.top + offsetY}px)`;
      if (transform !== lastTransform) {
        content.style.transform = transform;
        lastTransform = transform;
      }

      const anchorEndWidth = `${rect.width - offsetX}px`;
      if (anchorEndWidth !== lastAnchorEndWidth) {
        content.style.setProperty(ANCHOR_END_WIDTH_PROPERTY, anchorEndWidth);
        lastAnchorEndWidth = anchorEndWidth;
      }

      frameId = requestAnimationFrame(updatePosition);
    };

    updatePosition();
    return () => cancelAnimationFrame(frameId);
  }, [open, anchorRef, offsetX, offsetY]);

  const onOutsideClickRef = useRef(onOutsideClick);
  const onEscapeKeyDownRef = useRef(onEscapeKeyDown);
  useLayoutEffect(() => {
    onOutsideClickRef.current = onOutsideClick;
    onEscapeKeyDownRef.current = onEscapeKeyDown;
  });

  useEffect(() => {
    if (!open) {
      return;
    }

    const handlePointerDown = ({ target }: PointerEvent) => {
      if (!(target instanceof Node)) {
        return;
      }

      const isInside =
        contentRef.current?.contains(target) ||
        triggerRef?.current?.contains(target);
      if (!isInside) {
        onOutsideClickRef.current?.();
      }
    };

    const handleKeyDown = ({ key }: KeyboardEvent) => {
      if (key === 'Escape') {
        onEscapeKeyDownRef.current?.();
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, triggerRef]);

  if (!open) {
    return null;
  }

  return createPortal(
    <div
      ref={contentRef}
      className={`${themeClass} ${styles.content} ${className ?? ''}`}
    >
      {children}
    </div>,
    document.body,
  );
};

export default Popover;
