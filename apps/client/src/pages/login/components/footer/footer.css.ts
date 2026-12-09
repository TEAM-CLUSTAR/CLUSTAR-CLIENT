import { style } from '@vanilla-extract/css';

import { color, spacing, typography } from '@cds/token/v2';

export const container = style({
  position: 'relative',
  display: 'flex',
  alignItems: 'center',
  // TODO: Figma에서 공백 문자로 간격을 표현, v2 spacing 미적용
  gap: spacing[8],
  // TODO: 하단 여백(42px)이 Figma 하드코딩 값
  paddingBottom: '4.2rem',
});

const footerText = style({
  ...typography.label_sm,
  color: color.text.secondary,
});

export const text = style([footerText]);

export const dot = style([footerText]);
