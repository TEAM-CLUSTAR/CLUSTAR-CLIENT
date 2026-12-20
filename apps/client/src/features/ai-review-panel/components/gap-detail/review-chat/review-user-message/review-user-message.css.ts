import { style } from '@vanilla-extract/css';
import { recipe } from '@vanilla-extract/recipes';

import { color, radius, spacing, typography } from '@cds/token/v2';

export const container = style({
  display: 'flex',
  flexDirection: 'column',
  gap: spacing[8],
  width: 'fit-content',
  maxWidth: '33.2rem',
  marginLeft: 'auto',
  padding: `${spacing[8]} ${spacing[16]}`,
  borderRadius: radius.lg,
  backgroundColor: color.bg.muted,
});

export const content = recipe({
  base: {
    ...typography.body_lg,
    color: color.text.primary,
    whiteSpace: 'pre-wrap',
    overflowWrap: 'anywhere',
  },
  variants: {
    isExpanded: {
      false: {
        display: '-webkit-box',
        overflow: 'hidden',
        WebkitBoxOrient: 'vertical',
        WebkitLineClamp: 5,
      },
    },
  },
});

export const toggleButton = style({
  ...typography.label_md,
  display: 'flex',
  gap: spacing[2],
  color: color.text.secondary,
});
