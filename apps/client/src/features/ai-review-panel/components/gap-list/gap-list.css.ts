import { style } from '@vanilla-extract/css';

import { spacing } from '@cds/token/v2';

export const container = style({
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
