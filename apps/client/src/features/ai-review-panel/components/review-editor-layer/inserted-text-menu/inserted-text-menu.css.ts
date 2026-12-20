import { style } from '@vanilla-extract/css';

import { color, radius, shadow, spacing, typography } from '@cds/token/v2';

export const trigger = style({
  display: 'flex',
});

export const menu = style({
  width: '22.8rem',
  padding: spacing[4],
  border: `1px solid ${color.border.subtle}`,
  borderRadius: radius.lg,
  backgroundColor: color.bg.elevated,
  boxShadow: shadow.floating,
});

export const item = style({
  ...typography.label_md,
  display: 'flex',
  alignItems: 'center',
  gap: spacing[8],
  width: '100%',
  height: '3.6rem',
  padding: `0 ${spacing[8]}`,
  borderRadius: radius.md,
  color: color.text.danger,

  ':hover': {
    backgroundColor: color.bg.hover,
  },
});
