import { style } from '@vanilla-extract/css';

import { themeVars } from '@cds/ui';

export const root = style({
  minHeight: '100vh',
  minWidth: '100vw',
  backgroundColor: themeVars.color.grey50,
});

export const content = style({
  display: 'flex',
});

export const mainContent = style({
  flexGrow: 1,
  height: '100vh',
  minWidth: 0,
  overflow: 'auto',
});
