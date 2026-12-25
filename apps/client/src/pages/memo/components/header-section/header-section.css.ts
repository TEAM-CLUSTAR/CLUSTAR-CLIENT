import { keyframes, style } from '@vanilla-extract/css';
import { recipe } from '@vanilla-extract/recipes';

import { color, radius, spacing, typography, zIndex } from '@cds/token/v2';

/** 헤더 아래에 고정되는 요소가 쓰는 헤더 높이 (내용 40px + 아래 border 1px) */
export const HEADER_HEIGHT = '4.1rem';

export const container = recipe({
  base: {
    position: 'sticky',
    top: 0,
    zIndex: zIndex.shell,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: HEADER_HEIGHT,
    padding: `0 ${spacing[24]}`,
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

export const crumbButton = style({
  borderRadius: radius.sm,
  color: 'inherit',

  ':hover': {
    color: color.text.primary,
  },

  ':focus-visible': {
    outline: `2px solid ${color.border.focus}`,
    outlineOffset: '2px',
  },
});

export const currentCrumb = style({
  maxWidth: '24rem',
  overflow: 'hidden',
  color: color.text.primary,
  textOverflow: 'ellipsis',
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

export const saveFailedStatus = style({
  ...typography.label_sm,
  display: 'flex',
  alignItems: 'center',
  gap: spacing[2],
  color: color.text.danger,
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
