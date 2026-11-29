import { style } from '@vanilla-extract/css';

import { spacing } from '@cds/token/v2';
import { themeVars } from '@cds/ui';

const HEADER_CONTAINER = 'header';
const HEADER_MAX_WIDTH = '1104px';
const HEADER_MIN_WIDTH = '732px';
const LIST_MIN_WIDTH = '816px';

export const container = style({
  width: '100%',
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
});

export const headerSection = style({
  width: '100%',
  paddingInline: spacing[24],
  flexShrink: 0,
  containerType: 'inline-size',
  containerName: HEADER_CONTAINER,
  overflow: 'hidden',
  scrollbarGutter: 'stable',
});

export const headerContainer = style({
  width: '100%',
  maxWidth: HEADER_MIN_WIDTH,
  marginInline: 'auto',
  position: 'sticky',
  top: 0,
  backgroundColor: themeVars.color.grey50,

  '@container': {
    [`${HEADER_CONTAINER} (min-width: ${LIST_MIN_WIDTH})`]: {
      maxWidth: HEADER_MAX_WIDTH,
    },
  },
});

export const scrollArea = style({
  flex: 1,
  minHeight: 0,
  overflowY: 'auto',
  scrollbarGutter: 'stable',
});
