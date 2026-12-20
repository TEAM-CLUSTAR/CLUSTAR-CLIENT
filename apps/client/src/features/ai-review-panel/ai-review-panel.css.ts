import { style } from '@vanilla-extract/css';

import { color, radius, spacing, typography } from '@cds/token/v2';

export const container = style({
  display: 'flex',
  flexDirection: 'column',
  width: '40rem',
  height: '100%',
  borderRadius: radius.lg,
  backgroundColor: color.bg.canvas,
  overflow: 'hidden',
});

export const header = style({
  display: 'flex',
  alignItems: 'center',
  gap: spacing[4],
  height: '4.8rem',
  padding: `0 ${spacing[20]}`,
  flexShrink: 0,
});

export const title = style({
  ...typography.title_sm,
  color: color.text.primary,
});

export const remainingCount = style({
  ...typography.label_sm,
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  minWidth: '2rem',
  height: '2rem',
  padding: `0 ${spacing[4]}`,
  borderRadius: radius.full,
  backgroundColor: color.bg.brand,
  color: color.text.on_brand,
});

export const listContent = style({
  display: 'flex',
  flexDirection: 'column',
  gap: spacing[16],
  flex: 1,
  overflowY: 'auto',
  padding: `${spacing[8]} ${spacing[20]}`,
});

export const list = style({
  display: 'flex',
  flexDirection: 'column',
  gap: spacing[12],
});

export const footer = style({
  display: 'flex',
  flexDirection: 'column',
  gap: spacing[8],
  padding: spacing[20],
});
