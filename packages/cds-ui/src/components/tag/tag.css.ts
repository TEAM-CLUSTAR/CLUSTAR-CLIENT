import { style } from '@vanilla-extract/css';
import { recipe } from '@vanilla-extract/recipes';

import { color, radius, spacing, typography } from '@cds/token/v2';

const { tag } = color;

export const container = recipe({
  base: {
    display: 'inline-flex',
    alignItems: 'center',
    flexShrink: 0,
    gap: spacing[2],
    padding: `0 ${spacing[4]}`,
    borderRadius: radius.sm,
    userSelect: 'none',
  },
  variants: {
    size: {
      sm: { height: '2rem', maxWidth: '12rem', ...typography.label_sm },
      md: { height: '2.4rem', maxWidth: '16rem', ...typography.label_md },
    },
    color: {
      grey: { backgroundColor: tag.default_bg, color: tag.default_text },
      rose: { backgroundColor: tag.rose_bg, color: tag.rose_text },
      orange: { backgroundColor: tag.orange_bg, color: tag.orange_text },
      amber: { backgroundColor: tag.amber_bg, color: tag.amber_text },
      lime: { backgroundColor: tag.lime_bg, color: tag.lime_text },
      green: { backgroundColor: tag.green_bg, color: tag.green_text },
      teal: { backgroundColor: tag.teal_bg, color: tag.teal_text },
      cyan: { backgroundColor: tag.cyan_bg, color: tag.cyan_text },
      sky: { backgroundColor: tag.sky_bg, color: tag.sky_text },
      violet: { backgroundColor: tag.violet_bg, color: tag.violet_text },
      magenta: { backgroundColor: tag.magenta_bg, color: tag.magenta_text },
      none: {
        backgroundColor: 'transparent',
        color: tag.system_subtle_text,
        border: `1px solid ${tag.system_subtle_border}`,
      },
    },
    removable: {
      true: {
        paddingLeft: '0.7rem',
        selectors: {
          '&:hover': {
            backgroundImage: `linear-gradient(${color.bg.hover}, ${color.bg.hover})`,
          },
        },
      },
    },
  },
});

export const text = style({
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
});

export const removeIcon = recipe({
  variants: {
    size: {
      sm: { width: '1.2rem', height: '1.2rem' },
      md: { width: '1.4rem', height: '1.4rem' },
    },
  },
});
