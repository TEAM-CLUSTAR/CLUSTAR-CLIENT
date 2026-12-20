import { style } from '@vanilla-extract/css';

import { color, radius, spacing } from '@cds/token/v2';
import { popoverVars } from '@cds/ui';

export const container = style({
  display: 'flex',
  flexDirection: 'column',
  borderRadius: radius.md,
  backgroundColor: color.bg.canvas,
  minHeight: '100%',
  width: '100%',
});

export const layoutContainer = style({
  display: 'flex',
  flex: 1,
  flexDirection: 'column',
  alignItems: 'center',
  width: '100%',
});

export const metaEditorContainer = style({
  width: '100%',
  maxWidth: '72rem',
  padding: `${spacing[0]} ${spacing[24]}`,
});

export const divider = style({
  width: '100%',
  margin: 0,
  borderColor: color.border.subtle,
});
export const tagPickerPopover = style({
  width: popoverVars.anchorEndWidth,
});

export const footer = style({
  position: 'sticky',
  bottom: 0,
  alignSelf: 'center',
  width: '100%',
  maxWidth: '72rem',
});
