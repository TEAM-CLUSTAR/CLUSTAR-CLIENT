import { style } from '@vanilla-extract/css';

import { color, spacing } from '@cds/token/v2';

export const container = style({
  display: 'flex',
  alignItems: 'center',
  gap: spacing[6],
  padding: `${spacing[8]} ${spacing[8]} ${spacing[8]} ${spacing[12]}`,
  borderRadius: '1rem',
  backgroundColor: color.bg.subtle,
});

export const message = style({
  fontSize: '1.3rem',
  fontWeight: '500',
  lineHeight: '1.8rem',
  color: color.text.primary,
});

export const actions = style({
  display: 'flex',
  gap: spacing[4],
  marginLeft: 'auto',
});
