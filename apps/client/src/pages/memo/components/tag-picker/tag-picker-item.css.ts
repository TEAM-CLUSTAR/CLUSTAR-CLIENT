import { style } from '@vanilla-extract/css';
import { recipe } from '@vanilla-extract/recipes';

import { color, radius, spacing, typography } from '@cds/token/v2';

export const ITEM_HEIGHT = '3.6rem';

export const row = style({
  display: 'flex',
  alignItems: 'center',
  gap: spacing[6],
  flexShrink: 0,
  width: '100%',
  height: ITEM_HEIGHT,
  paddingLeft: spacing[8],
  paddingRight: spacing[12],
  borderRadius: radius.md,
  cursor: 'pointer',
  outline: 'none',

  selectors: {
    '&:hover, &:focus-visible': {
      backgroundColor: color.bg.hover,
    },
  },
});

export const lead = recipe({
  base: {
    position: 'relative',
    flexShrink: 0,
    width: '1.6rem',
    height: '1.6rem',
  },
  variants: {
    interactive: {
      true: {
        padding: 0,
        border: 'none',
        background: 'none',
        cursor: 'pointer',
      },
      false: {},
    },
  },
});

export const dot = style({
  position: 'absolute',
  top: '0.5rem',
  left: '0.5rem',
  width: '0.6rem',
  height: '0.6rem',
  borderRadius: '1.5px',

  selectors: {
    [`${row}:hover button > &`]: {
      display: 'none',
    },
  },
});

export const arrow = style({
  display: 'none',

  selectors: {
    [`${row}:hover &`]: {
      display: 'block',
    },
  },
});

export const label = style({
  ...typography.label_md,
  flex: 1,
  minWidth: 0,
  color: color.text.primary,
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
});
