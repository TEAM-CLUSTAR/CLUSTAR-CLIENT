import { style } from '@vanilla-extract/css';
import { recipe } from '@vanilla-extract/recipes';

import { color, radius, spacing, typography } from '@cds/token/v2';

export const container = recipe({
  base: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: spacing[8],
    width: '100%',
    padding: spacing[12],
    borderRadius: radius.md,
  },
  variants: {
    type: {
      info: { backgroundColor: color.bg.brand_subtle },
      success: { backgroundColor: color.bg.brand_subtle },
      warning: { backgroundColor: color.bg.warning_subtle },
      error: { backgroundColor: color.bg.danger_subtle },
    },
  },
});

export const message = style({
  ...typography.label_md,
  flex: 1,
  color: color.text.primary,
});

export const action = style({
  ...typography.label_sm,
  height: '2rem',
  padding: `0 ${spacing[4]}`,
  color: color.text.secondary,
  textDecoration: 'underline',
  textUnderlinePosition: 'from-font',
});
