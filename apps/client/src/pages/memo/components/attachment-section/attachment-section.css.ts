import { style } from '@vanilla-extract/css';

import { spacing, typography } from '@cds/token/v2';

export const container = style({
  ...typography.label_sm,
  display: 'flex',
  flexDirection: 'column',
  gap: spacing[20],
  paddingBottom: spacing[20],
});

export const attachment = style({
  display: 'flex',
  flexDirection: 'column',
  gap: spacing[8],
});

export const filesContainer = style({
  display: 'flex',
  flexDirection: 'column',
  gap: spacing[12],
  width: '100%',
});

export const imagesContainer = style({
  display: 'flex',
  gap: spacing[12],
  overflowX: 'scroll',
});

export const imageItem = style({
  flexShrink: 0,
  width: '24rem',
});
