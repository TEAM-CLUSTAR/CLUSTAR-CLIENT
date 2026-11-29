import { style } from '@vanilla-extract/css';
import { recipe } from '@vanilla-extract/recipes';

import { color, radius, shadow, spacing, typography } from '@cds/token/v2';

export const cardContainer = recipe({
  base: {
    display: 'flex',
    flexDirection: 'column',
    gap: spacing[12],
    padding: `${spacing[16]} ${spacing[20]}`,
    minWidth: 0,
    borderRadius: radius.lg,
    border: `1px solid ${color.border.subtle}`,
    backgroundColor: color.bg.canvas,
    cursor: 'pointer',

    ':hover': {
      borderColor: color.border.default,
      boxShadow: shadow.hover,
    },
  },
  variants: {
    isSelected: {
      true: {
        selectors: {
          '&, &:hover': {
            border: `1.5px solid ${color.border.focus}`,
            boxShadow: 'none',
          },
        },
      },
    },
    isDragging: {
      true: {
        selectors: {
          '&, &:hover': {
            border: `1.5px solid ${color.border.brand}`,
            boxShadow: shadow.drag,
          },
        },
      },
    },
  },
});

export const top = style({
  display: 'flex',
  alignItems: 'center',
  gap: spacing[8],
  height: '2rem',
});

export const tagContainer = style({
  position: 'relative',
  display: 'flex',
  gap: spacing[4],
  flex: '1 1 0',
  minWidth: 0,
});

export const tagMeasure = style({
  position: 'absolute',
  display: 'flex',
  gap: spacing[4],
  visibility: 'hidden',
});

export const hiddenTagBadge = style({
  position: 'relative',
  display: 'flex',
});

export const hiddenTagTooltip = style({
  position: 'absolute',
  top: `calc(100% + ${spacing[4]})`,
  left: 0,
  zIndex: 1,
  display: 'none',

  selectors: {
    [`${hiddenTagBadge}:hover &`]: {
      display: 'block',
    },
  },
});

export const actionContainer = style({
  display: 'flex',
  gap: spacing[2],
});

export const textContainer = style({
  display: 'flex',
  flexDirection: 'column',
  gap: spacing[6],
});

export const title = style({
  ...typography.title_sm,
  color: color.text.primary,
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
});

export const preview = style({
  ...typography.body_md,
  height: '4.4rem',
  color: color.text.secondary,
  display: '-webkit-box',
  WebkitLineClamp: 2,
  WebkitBoxOrient: 'vertical',
  overflow: 'hidden',
  wordBreak: 'break-word',
});

export const meta = style({
  ...typography.label_sm,
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  color: color.text.tertiary,
});

export const countContainer = style({
  display: 'flex',
  gap: spacing[12],
});

export const count = style({
  display: 'flex',
  alignItems: 'center',
  gap: spacing[4],
});

export const date = recipe({
  variants: {
    isTrash: {
      true: { color: color.text.danger },
    },
  },
});
