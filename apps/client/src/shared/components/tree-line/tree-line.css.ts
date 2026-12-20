import { style } from '@vanilla-extract/css';
import { recipe } from '@vanilla-extract/recipes';

import { color, radius } from '@cds/token/v2';

const BRANCH_LINE = `1px solid ${color.border.default}`;

export const indent = style({
  display: 'flex',
  flexShrink: 0,
  gap: '1.2rem',
  paddingLeft: '0.8rem',
  marginRight: '-0.2rem',
});

const elbow = {
  content: '',
  position: 'absolute',
  left: 0,
  right: 0,
} as const;

export const branch = recipe({
  base: {
    position: 'relative',
    width: '1.2rem',
  },
  variants: {
    type: {
      line: {
        borderLeft: BRANCH_LINE,
      },
      branch: {
        borderLeft: BRANCH_LINE,
        '::after': {
          ...elbow,
          top: '50%',
          borderTop: BRANCH_LINE,
        },
      },
      last: {
        '::after': {
          ...elbow,
          top: 0,
          height: '50%',
          borderLeft: BRANCH_LINE,
          borderBottom: BRANCH_LINE,
          borderBottomLeftRadius: radius.sm,
        },
      },
      none: {},
    },
  },
});
