import { style } from '@vanilla-extract/css';

import { zIndex } from '@cds/token/v2';

export const content = style({
  position: 'fixed',
  top: 0,
  left: 0,
  zIndex: zIndex.popover,
});
