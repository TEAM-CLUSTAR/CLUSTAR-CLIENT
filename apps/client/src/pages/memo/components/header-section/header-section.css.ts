import { keyframes, style } from '@vanilla-extract/css';
import { recipe } from '@vanilla-extract/recipes';

import { color, radius, spacing, typography, zIndex } from '@cds/token/v2';

export const container = recipe({
  base: {
    position: 'sticky',
    top: 0,
    zIndex: zIndex.shell,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: `${spacing[8]} ${spacing[24]}`,
    borderBottom: '1px solid transparent',
    backgroundColor: color.bg.canvas,
  },
  variants: {
    isScrolled: {
      true: { borderBottomColor: color.border.subtle },
      false: {},
    },
  },
});

export const breadcrumb = style({
  ...typography.label_sm,
  display: 'flex',
  alignItems: 'center',
  gap: spacing[6],
  color: color.text.tertiary,
});

export const crumb = style({
  display: 'flex',
  alignItems: 'center',
  gap: spacing[6],
  whiteSpace: 'nowrap',
});

export const currentCrumb = style({
  color: color.text.primary,
  whiteSpace: 'nowrap',
});

export const actions = style({
  display: 'flex',
  alignItems: 'center',
  gap: spacing[12],
});

export const saveStatus = style({
  ...typography.label_sm,
  display: 'flex',
  alignItems: 'center',
  gap: spacing[4],
  color: color.text.tertiary,
  whiteSpace: 'nowrap',
});

const rotate = keyframes({
  to: { transform: 'rotate(360deg)' },
});

export const spinner = style({
  width: '1.4rem',
  height: '1.4rem',
  border: `0.175rem solid ${color.icon.secondary}`,
  borderTopColor: 'transparent',
  borderRadius: radius.full,
  animation: `${rotate} 1s linear infinite`,
});
