import { style } from '@vanilla-extract/css';

import { color, radius, spacing, typography } from '@cds/token/v2';

export const container = style({
  display: 'flex',
  width: '100%',
  padding: spacing[12],
});

export const bar = style({
  display: 'flex',
  flex: 1,
  alignItems: 'center',
  justifyContent: 'space-between',
  minWidth: 0,
  padding: `${spacing[12]} ${spacing[16]} ${spacing[12]} ${spacing[20]}`,
  borderRadius: radius.full,
  backgroundColor: color.bg.subtle,
});

export const summary = style({
  display: 'flex',
  alignItems: 'center',
  gap: spacing[8],
});

export const count = style({
  ...typography.body_md,
  display: 'flex',
  alignItems: 'center',
  gap: spacing[2],
  color: color.text.secondary,
});

export const review = style({
  display: 'flex',
  alignItems: 'center',
  gap: spacing[8],
});

export const charCount = style({
  ...typography.label_md,
  color: color.text.tertiary,
  whiteSpace: 'nowrap',
});

export const divider = style({
  width: '1px',
  height: '2.4rem',
  margin: 0,
  border: 'none',
  backgroundColor: color.border.subtle,
});
