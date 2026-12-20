import { style } from '@vanilla-extract/css';

import { color, spacing } from '@cds/token/v2';

export const container = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  gap: spacing[16],
  height: '100vh',
  backgroundColor: color.bg.subtle,
});

export const code = style({
  color: color.text.secondary,
  fontSize: '10.4rem',
  fontWeight: 700,
  lineHeight: '11.2rem',
  opacity: 0.4,
});
