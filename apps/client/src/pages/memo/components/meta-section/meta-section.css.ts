import { style } from '@vanilla-extract/css';

import { color, spacing, typography } from '@cds/token/v2';

export const container = style({
  display: 'flex',
  flexDirection: 'column',
  padding: `${spacing[20]} 0`,
  gap: spacing[16],
});

export const title = style({
  ...typography.title_lg,
});

export const metaContainer = style({
  display: 'flex',
  flexDirection: 'column',
  gap: spacing[8],
});

export const meta = style({
  ...typography.label_md,
  display: 'flex',
  gap: spacing[16],
  color: color.text.secondary,
});

export const labelContainer = style({
  display: 'flex',
  alignItems: 'center',
  gap: spacing[4],
  width: '12rem',
});

export const tagList = style({
  width: '42rem',
  overflow: 'hidden',
  whiteSpace: 'nowrap',
  textOverflow: 'ellipsis',
  cursor: 'pointer',
});

export const tagItem = style({
  display: 'inline-block',
  verticalAlign: 'middle',
  selectors: {
    '& + &': {
      marginLeft: spacing[4],
    },
  },
});
