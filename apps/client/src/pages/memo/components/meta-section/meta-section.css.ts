import { style } from '@vanilla-extract/css';

import { color, spacing, typography } from '@cds/token/v2';

export const container = style({
  display: 'flex',
  flexDirection: 'column',
  padding: `${spacing[20]} 0`,
  gap: spacing[24],
  borderBottom: `1px solid ${color.border.subtle}`,
});

export const title = style({
  ...typography.title_xl,
  width: '100%',
  padding: 0,
  outline: 'none',
  resize: 'none',
  fieldSizing: 'content',
  backgroundColor: 'transparent',
  color: color.text.primary,

  '::placeholder': {
    color: color.text.disabled,
  },
});

export const metaContainer = style({
  display: 'flex',
  flexDirection: 'column',
  gap: spacing[8],
});

export const meta = style({
  display: 'flex',
  alignItems: 'flex-start',
  lineHeight: '2.4rem',
  gap: spacing[16],
});

export const labelContainer = style({
  ...typography.label_md,
  color: color.text.secondary,
  display: 'flex',
  alignItems: 'center',
  flexShrink: 0,
  gap: spacing[4],
  width: '12rem',
});

export const valueText = style({
  ...typography.body_md,
  color: color.text.primary,
});

export const tagList = style({
  display: 'flex',
  flex: 1,
  minWidth: 0,
  flexWrap: 'wrap',
  gap: spacing[4],
  cursor: 'pointer',
});
