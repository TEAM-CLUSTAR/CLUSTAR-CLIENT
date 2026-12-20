import { style } from '@vanilla-extract/css';

import { color, radius, spacing, typography } from '@cds/token/v2';

export const container = style({
  display: 'flex',
  flexDirection: 'column',
  gap: spacing[16],
  padding: spacing[16],
  border: `1px solid ${color.border.default}`,
  borderRadius: radius.lg,
});

export const header = style({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
});

export const titleGroup = style({
  display: 'flex',
  alignItems: 'center',
  gap: spacing[4],
});

export const title = style({
  ...typography.title_sm,
  color: color.text.primary,
});

export const field = style({
  display: 'flex',
  flexDirection: 'column',
  gap: spacing[8],
});

export const label = style({
  ...typography.label_sm,
  color: color.text.secondary,
});

export const inputBox = style({
  display: 'flex',
  padding: `${spacing[8]} ${spacing[12]}`,
  border: `1px solid ${color.border.default}`,
  borderRadius: radius.md,
});

export const input = style({
  ...typography.body_md,
  width: '100%',
  outline: 'none',
  resize: 'none',
  overflow: 'hidden',
  color: color.text.primary,
});

export const toggle = style({
  ...typography.label_sm,
  display: 'flex',
  alignItems: 'center',
  alignSelf: 'flex-start',
  gap: spacing[2],
  color: color.text.secondary,
});

export const rawBox = style({
  display: 'flex',
  flexDirection: 'column',
  gap: spacing[4],
  padding: `${spacing[8]} ${spacing[12]}`,
  borderRadius: radius.md,
  backgroundColor: color.bg.subtle,
});

export const rawLabel = style({
  ...typography.label_sm,
  color: color.text.tertiary,
});

export const rawText = style({
  ...typography.body_md,
  color: color.text.secondary,
  whiteSpace: 'pre-wrap',
});
