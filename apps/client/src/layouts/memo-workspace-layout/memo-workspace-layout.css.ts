import { style } from '@vanilla-extract/css';

import { spacing } from '@cds/token/v2';

export const workspace = style({
  display: 'flex',
  width: '100%',
  height: '100%',
  minHeight: 0,
});

export const main = style({
  display: 'flex',
  flexDirection: 'column',
  flex: 1,
  minWidth: 0,
});

export const content = style({
  flex: 1,
  minHeight: 0,
  overflowY: 'auto',
});

export const sidePanelSlot = style({
  flexShrink: 0,
  padding: spacing[8],
  selectors: {
    '&:empty': { display: 'none' },
  },
});
