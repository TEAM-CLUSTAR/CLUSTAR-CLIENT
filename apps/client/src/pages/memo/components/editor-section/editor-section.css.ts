import { style } from '@vanilla-extract/css';

import { color, spacing, typography } from '@cds/token/v2';

export const container = style({
  padding: `${spacing[20]} 0`,
  height: '100%',
});

export const input = style({
  ...typography.body_lg,
  color: color.text.primary,
  outline: 'none',
});
