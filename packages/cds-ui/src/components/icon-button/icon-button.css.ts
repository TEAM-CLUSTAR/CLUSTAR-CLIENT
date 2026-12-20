import { recipe } from '@vanilla-extract/recipes';

import { color, radius } from '@cds/token/v2';

export const button = recipe({
  base: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: color.icon.secondary,

    selectors: {
      '&:hover:not(:disabled), &:active:not(:disabled)': {
        color: color.icon.primary,
      },
      '&:disabled': { color: color.icon.disabled, cursor: 'not-allowed' },
    },
  },
  variants: {
    variant: {
      ghost: {
        selectors: {
          '&:hover:not(:disabled)': { backgroundColor: color.bg.hover },
          '&:active:not(:disabled)': { backgroundColor: color.bg.pressed },
          '&[aria-pressed="true"]': {
            color: color.icon.primary,
            backgroundColor: color.bg.selected,
          },
        },
      },
      subtle: {
        backgroundColor: color.bg.muted,
        selectors: {
          '&:hover:not(:disabled)': {
            backgroundImage: `linear-gradient(${color.bg.hover}, ${color.bg.hover})`,
          },
          '&:active:not(:disabled)': {
            backgroundImage: `linear-gradient(${color.bg.pressed}, ${color.bg.pressed})`,
          },
          '&[aria-pressed="true"]': {
            color: color.icon.brand,
            backgroundColor: color.bg.brand_subtle,
          },
        },
      },
    },
    size: {
      sm: { width: '2.4rem', height: '2.4rem', borderRadius: radius.sm },
      md: { width: '3.2rem', height: '3.2rem', borderRadius: radius.md },
      lg: { width: '4rem', height: '4rem', borderRadius: radius.md },
    },
  },
});
