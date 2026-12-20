import { style } from '@vanilla-extract/css';
import { recipe } from '@vanilla-extract/recipes';

import { color, radius, spacing, typography } from '@cds/token/v2';

export const container = style({
  display: 'flex',
  gap: spacing[20],
  boxShadow: `inset 0 -1px 0 ${color.border.subtle}`,
});

export const tab = recipe({
  base: {
    ...typography.label_md,
    display: 'flex',
    gap: spacing[6],
    padding: '1rem 0',
    borderBottom: '2px solid transparent',
    color: color.text.tertiary,
  },
  variants: {
    isSelected: {
      true: {
        borderBottomColor: color.text.primary,
        color: color.text.primary,
      },
      false: {
        ':hover': {
          color: color.text.secondary,
        },
      },
    },
  },
});

export const count = style({
  ...typography.label_sm,
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  minWidth: '2rem',
  height: '2rem',
  padding: `0 ${spacing[4]}`,
  borderRadius: radius.full,
  backgroundColor: color.bg.muted,
  color: color.text.secondary,
});
