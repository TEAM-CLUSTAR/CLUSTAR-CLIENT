import { style } from '@vanilla-extract/css';
import { recipe } from '@vanilla-extract/recipes';

import { color, radius, spacing, typography, zIndex } from '@cds/token/v2';

export const container = style({
  display: 'flex',
  flexDirection: 'column',
  gap: spacing[12],
  padding: `${spacing[12]} ${spacing[20]}`,
});

export const nav = style({
  display: 'flex',
  justifyContent: 'space-between',
});

export const backButton = style({
  ...typography.label_md,
  display: 'flex',
  alignItems: 'center',
  gap: spacing[6],
  height: '2.4rem',
  paddingLeft: spacing[4],
  color: color.text.secondary,
});

export const pager = style({
  display: 'flex',
  alignItems: 'center',
  gap: spacing[4],
});

export const page = style({
  ...typography.label_sm,
  color: color.text.tertiary,
});

export const currentPage = style({
  color: color.text.secondary,
});

export const card = recipe({
  base: {
    position: 'relative',
    isolation: 'isolate',
    display: 'flex',
    flexDirection: 'column',
    gap: spacing[12],
    padding: `${spacing[12]} ${spacing[16]}`,
    borderRadius: radius.md,
    border: `1px solid ${color.border.subtle}`,
    wordBreak: 'break-word',

    '::before': {
      content: '',
      position: 'absolute',
      inset: '-0.5rem',
      zIndex: -2,
      borderRadius: radius.md,
      backgroundImage:
        'conic-gradient(from 90deg, #A8E8FC 0%, #A8BCFE 33%, #A8A9FE 75%, #A8E8FC 100%)',
      filter: 'blur(6px)',
      opacity: 0.2,
    },

    '::after': {
      content: '',
      position: 'absolute',
      inset: 0,
      zIndex: -1,
      borderRadius: 'inherit',
      backgroundColor: color.bg.canvas,
    },
  },
  variants: {
    isExpanded: {
      true: { paddingBlock: spacing[16] },
    },
  },
});

export const cardHeader = style({
  display: 'flex',
});

export const titleGroup = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  gap: spacing[8],
  flex: 1,
});

export const title = style({
  ...typography.title_md,
  color: color.text.primary,
});

export const expandButton = style({
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  width: '2rem',
  height: '2rem',
});

export const description = style({
  ...typography.body_lg,
  color: color.text.primary,
});

export const tooltipContainer = style({
  position: 'relative',
  display: 'flex',
});

export const tooltipTrigger = style({
  ...typography.label_sm,
  display: 'flex',
  gap: spacing[2],
  paddingLeft: spacing[4],
  color: color.text.tertiary,
  cursor: 'default',
});

export const tooltip = style({
  position: 'absolute',
  top: `calc(100% + ${spacing[4]})`,
  left: 0,
  zIndex: zIndex.tooltip,
  display: 'none',
  pointerEvents: 'none',

  selectors: {
    [`${tooltipTrigger}:hover + &`]: {
      display: 'block',
    },
  },
});
