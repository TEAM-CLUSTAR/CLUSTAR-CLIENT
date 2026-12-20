import { style } from '@vanilla-extract/css';
import { recipe } from '@vanilla-extract/recipes';

import { color, radius, shadow, spacing, typography } from '@cds/token/v2';

const MAX_VISIBLE_ITEMS = 8;

export const container = style({
  display: 'flex',
  flexDirection: 'column',
  gap: spacing[4],
  width: '100%',
  padding: spacing[8],
  border: `1px solid ${color.border.subtle}`,
  borderRadius: radius.lg,
  backgroundColor: color.bg.elevated,
  boxShadow: shadow.floating,
});

export const field = recipe({
  base: {
    display: 'flex',
    alignItems: 'center',
    width: '100%',
    padding: spacing[8],
    gap: spacing[4],
    outline: `0.15rem solid ${color.border.focus}`,
    outlineOffset: '-0.15rem',
    borderRadius: radius.md,
    minHeight: '4rem',
  },
  variants: {
    hasError: {
      true: {
        outlineColor: color.border.danger,
      },
      false: {},
    },
  },
});

export const chips = style({
  display: 'flex',
  flex: 1,
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: spacing[4],
  minWidth: 0,
});

export const searchField = style({
  ...typography.label_md,
  display: 'inline-grid',
  flex: 1,
  maxWidth: '100%',

  '::after': {
    content: 'attr(data-value) " "',
    gridArea: '1 / 1',
    visibility: 'hidden',
    whiteSpace: 'pre',
  },
});

export const searchInput = style({
  ...typography.label_md,
  gridArea: '1 / 1',
  minWidth: 0,
  color: color.text.primary,
  outline: 'none',
  flexWrap: 'nowrap',
  width: '100%',
});

export const clearButton = style({
  alignSelf: 'flex-start',
  flexShrink: '0',
  borderRadius: radius.sm,
  cursor: 'pointer',
  selectors: {
    '&:hover': {
      backgroundColor: color.bg.hover,
    },
  },
});

export const list = style({
  width: '100%',
  maxHeight: `calc(3.6rem * ${MAX_VISIBLE_ITEMS})`,
  overflowY: 'auto',
});
