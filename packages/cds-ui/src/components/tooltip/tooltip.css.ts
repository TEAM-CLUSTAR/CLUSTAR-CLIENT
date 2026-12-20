import { keyframes, style } from '@vanilla-extract/css';
import { recipe } from '@vanilla-extract/recipes';

import { color, radius, spacing, typography, zIndex } from '@cds/token/v2';

const DISTANCE = 'calc(100% + 0.9rem)';

const hide = keyframes({
  from: { visibility: 'hidden' },
  to: { visibility: 'hidden' },
});

export const container = style({
  position: 'relative',
  display: 'inline-flex',
});

export const bubble = recipe({
  base: {
    ...typography.label_sm,
    position: 'absolute',
    zIndex: zIndex.tooltip,
    display: 'none',
    width: 'max-content',
    maxWidth: '24rem',
    padding: `${spacing[6]} ${spacing[8]}`,
    borderRadius: radius.sm,
    backgroundColor: color.bg.inverse,
    color: color.text.inverse,
    wordBreak: 'keep-all',
    overflowWrap: 'anywhere',
    pointerEvents: 'none',

    '::after': {
      content: '',
      position: 'absolute',
      width: '0.7rem',
      height: '0.7rem',
      backgroundColor: color.bg.inverse,
      transform: 'rotate(45deg)',
    },

    '@media': {
      '(hover: hover)': {
        selectors: {
          [`${container}:hover &`]: {
            display: 'block',
            animation: `${hide} 300ms`,
          },
        },
      },
    },
  },
  variants: {
    isOpen: {
      true: { display: 'block' },
    },
    align: {
      center: {
        left: '50%',
        transform: 'translateX(-50%)',
        '::after': { left: 'calc(50% - 0.35rem)' },
      },
      start: {
        left: 0,
        '::after': { left: spacing[12] },
      },
      end: {
        right: 0,
        '::after': { right: spacing[12] },
      },
    },
    position: {
      top: {
        bottom: DISTANCE,
        '::after': { bottom: '-0.35rem' },
      },
      bottom: {
        top: DISTANCE,
        '::after': { top: '-0.35rem' },
      },
      left: {
        top: '50%',
        right: DISTANCE,
        left: 'auto',
        transform: 'translateY(-50%)',
        '::after': {
          top: 'calc(50% - 0.35rem)',
          right: '-0.35rem',
          left: 'auto',
        },
      },
      right: {
        top: '50%',
        right: 'auto',
        left: DISTANCE,
        transform: 'translateY(-50%)',
        '::after': {
          top: 'calc(50% - 0.35rem)',
          right: 'auto',
          left: '-0.35rem',
        },
      },
    },
  },
});
