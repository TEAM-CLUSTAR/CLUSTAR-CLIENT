import { keyframes, style } from '@vanilla-extract/css';

import { color, radius, spacing } from '@cds/token/v2';

export const container = style({
  display: 'flex',
  flexDirection: 'column',
  gap: spacing[12],
  padding: `${spacing[16]} ${spacing[20]}`,
  borderRadius: radius.lg,
  border: `1px solid ${color.border.subtle}`,
  backgroundColor: color.bg.canvas,
  animation: `${keyframes({ '50%': { opacity: 0.5 } })} 1.5s ease-in-out infinite`,
});

export const tag = style({
  width: '6rem',
  height: '2.4rem',
  borderRadius: '0.6rem',
  backgroundColor: color.bg.muted,
});

export const title = style({
  width: '20rem',
  height: '2rem',
  borderRadius: radius.sm,
  backgroundColor: color.bg.muted,
});

export const description = style({
  display: 'flex',
  flexDirection: 'column',
  gap: '1rem',
});

export const firstLine = style({
  height: '1.4rem',
  borderRadius: radius.sm,
  backgroundColor: color.bg.muted,
});

export const secondLine = style({
  width: '22rem',
  height: '1.4rem',
  borderRadius: radius.sm,
  backgroundColor: color.bg.muted,
});
