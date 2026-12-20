import { style } from '@vanilla-extract/css';

import { color, radius } from '@cds/token/v2';
import { popoverVars } from '@cds/ui';

export const container = style({
  display: 'flex',
  flexDirection: 'column',
  borderRadius: radius.md,
  backgroundColor: color.bg.canvas,
  height: '100%',
});

export const metaEditorContainer = style({
  maxWidth: '72rem',
});

export const tagPickerPopover = style({
  width: popoverVars.anchorEndWidth,
});
