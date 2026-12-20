import { style } from '@vanilla-extract/css';
import { recipe } from '@vanilla-extract/recipes';

import { color, radius, spacing, typography } from '@cds/token/v2';

export const container = recipe({
  base: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing[16],
    height: '100%',
    padding: `0 ${spacing[24]}`,
  },
  variants: {
    isFullHeight: {
      true: {
        height: '100vh',
        backgroundColor: color.bg.subtle,
      },
    },
  },
});

export const iconWrap = recipe({
  base: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '4.8rem',
    height: '4.8rem',
    borderRadius: radius.full,
  },
  variants: {
    color: {
      secondary: { backgroundColor: color.bg.muted },
      brand: { backgroundColor: color.bg.brand_subtle },
      danger: { backgroundColor: color.bg.danger_subtle },
    },
  },
});

export const text = style({
  display: 'flex',
  flexDirection: 'column',
  gap: spacing[4],
  textAlign: 'center',
});

export const title = style({
  ...typography.title_sm,
  color: color.text.primary,
});

export const description = style({
  ...typography.body_md,
  color: color.text.secondary,
  whiteSpace: 'pre-line',
});
