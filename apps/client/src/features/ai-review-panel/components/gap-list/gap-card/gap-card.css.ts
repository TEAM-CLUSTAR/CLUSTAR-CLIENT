import { style } from '@vanilla-extract/css';
import { recipe } from '@vanilla-extract/recipes';

import { color, radius, spacing, typography } from '@cds/token/v2';

export const container = recipe({
  base: {
    display: 'flex',
    flexDirection: 'column',
    gap: spacing[4],
    padding: `${spacing[16]} ${spacing[20]}`,
    borderRadius: radius.lg,
    border: `1px solid ${color.border.subtle}`,
    backgroundColor: color.bg.canvas,
    wordBreak: 'break-word',
    cursor: 'pointer',

    ':hover': {
      borderColor: color.border.default,
    },
  },
  variants: {
    isDimmed: {
      true: { opacity: 0.6 },
    },
  },
});

export const top = style({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  paddingBottom: spacing[4],
});

export const status = style({
  display: 'flex',
  gap: spacing[2],
});

export const statusLabel = recipe({
  base: {
    ...typography.label_sm,
    color: color.text.tertiary,
  },
  variants: {
    isPending: {
      true: { color: color.text.brand },
    },
    isError: {
      true: { color: color.text.danger },
    },
  },
});

export const title = style({
  ...typography.title_sm,
  color: color.text.primary,
});

export const description = style({
  ...typography.body_md,
  color: color.text.secondary,
});
