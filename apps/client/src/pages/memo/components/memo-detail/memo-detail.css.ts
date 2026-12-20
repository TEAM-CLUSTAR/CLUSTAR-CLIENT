import { style } from '@vanilla-extract/css';

import { color, radius } from '@cds/token/v2';

export const container = style({
  display: 'flex',
  flexDirection: 'column',
  borderRadius: radius.md,
  backgroundColor: color.bg.canvas,
  height: '100%',
});
