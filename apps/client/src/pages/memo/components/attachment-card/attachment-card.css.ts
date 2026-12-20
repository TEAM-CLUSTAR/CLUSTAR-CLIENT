import { style } from '@vanilla-extract/css';
import { recipe } from '@vanilla-extract/recipes';

import { color, radius, shadow, spacing, typography } from '@cds/token/v2';

export const container = recipe({
  base: {
    position: 'relative',
    display: 'grid',
    padding: spacing[8],
    border: `1px solid ${color.border.subtle}`,
    borderRadius: radius.md,
    backgroundColor: color.bg.canvas,

    ':hover': {
      boxShadow: shadow.hover,
    },
  },
  variants: {
    type: {
      image: {
        gridTemplateColumns: 'minmax(0, 1fr) auto',
        gridTemplateAreas: '"thumbnail thumbnail" "info action"',
        rowGap: spacing[8],
        columnGap: spacing[4],
      },
      file: {
        gridTemplateColumns: 'auto minmax(0, 1fr) auto',
        gridTemplateAreas: '"thumbnail info action"',
        alignItems: 'center',
        columnGap: spacing[12],
      },
    },
  },
});

export const download = style({
  position: 'absolute',
  inset: 0,
  borderRadius: radius.md,
  cursor: 'pointer',

  ':focus-visible': {
    outline: `2px solid ${color.border.focus}`,
    outlineOffset: '-2px',
  },
});

export const thumbnail = recipe({
  base: {
    gridArea: 'thumbnail',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    backgroundColor: color.bg.muted,
  },
  variants: {
    type: {
      image: {
        width: '100%',
        height: '12.4rem',
        borderRadius: radius.md,
      },
      file: {
        width: '4rem',
        height: '4rem',
        borderRadius: radius.sm,
      },
    },
    isFailed: {
      true: { backgroundColor: color.bg.danger_subtle },
      false: {},
    },
  },
});

export const image = style({
  width: '100%',
  height: '100%',
  objectFit: 'cover',
});

export const info = style({
  gridArea: 'info',
  display: 'flex',
  flexDirection: 'column',
  gap: spacing[4],
  minWidth: 0,
});

export const name = style({
  ...typography.label_md,
  display: 'flex',
  color: color.text.primary,
  whiteSpace: 'nowrap',
});

export const baseName = style({
  overflow: 'hidden',
  textOverflow: 'ellipsis',
});

export const progress = style({
  display: 'block',
  width: '100%',
  height: '0.4rem',
  border: 'none',
  borderRadius: radius.full,
  overflow: 'hidden',
  appearance: 'none',
  backgroundColor: color.bg.muted,

  selectors: {
    '&::-webkit-progress-bar': {
      backgroundColor: color.bg.muted,
    },
    '&::-webkit-progress-value': {
      borderRadius: radius.full,
      backgroundColor: color.bg.brand,
    },
    '&::-moz-progress-bar': {
      borderRadius: radius.full,
      backgroundColor: color.bg.brand,
    },
  },
});

export const meta = style({
  ...typography.label_sm,
  color: color.text.tertiary,
  whiteSpace: 'nowrap',
});

export const failedMeta = style({
  display: 'flex',
  alignItems: 'center',
  gap: spacing[4],
});

export const failedText = style({
  ...typography.label_sm,
  color: color.text.danger,
  whiteSpace: 'nowrap',
});

export const retry = style({
  ...typography.label_sm,
  display: 'flex',
  alignItems: 'center',
  height: '2rem',
  color: color.text.secondary,
  textDecoration: 'underline',
  whiteSpace: 'nowrap',
  cursor: 'pointer',
});

export const action = style({
  position: 'relative',
  zIndex: 1,
  gridArea: 'action',
  display: 'flex',
  alignItems: 'center',
});
