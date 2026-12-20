import { style } from '@vanilla-extract/css';

import { color, spacing, typography } from '@cds/token/v2';

export const container = style({
  display: 'flex',
  flexDirection: 'column',
  gap: spacing[20],
  flex: 1,
  overflowY: 'auto',
  padding: `${spacing[16]} ${spacing[20]} ${spacing[8]}`,
});

export const aiMessage = style({
  ...typography.body_lg,
  color: color.text.primary,
  whiteSpace: 'pre-wrap',
  overflowWrap: 'anywhere',
});

export const loading = style({
  ...typography.body_lg,
  color: color.text.tertiary,
});

export const error = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  gap: spacing[12],
});

export const errorCallout = style({
  width: '100%',
});
