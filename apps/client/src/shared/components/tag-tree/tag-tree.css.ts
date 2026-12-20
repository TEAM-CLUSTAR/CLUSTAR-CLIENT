import { style } from '@vanilla-extract/css';
import { recipe } from '@vanilla-extract/recipes';

export const root = style({
  listStyle: 'none',
  display: 'flex',
  flexDirection: 'column',
});

export const item = style({
  display: 'flex',
  flexDirection: 'column',
});

export const row = style({
  display: 'flex',
});

export const content = style({
  flex: 1,
  minWidth: 0,
});

export const branchContainer = recipe({
  base: {
    display: 'grid',
    gridTemplateRows: '0fr',
    opacity: 0,
    visibility: 'hidden',
    transition:
      'grid-template-rows 0.2s ease, opacity 0.2s ease, visibility 0s 0.2s',
    '@media': {
      '(prefers-reduced-motion: reduce)': {
        transition: 'none',
      },
    },
  },
  variants: {
    isExpanded: {
      true: {
        gridTemplateRows: '1fr',
        opacity: 1,
        visibility: 'visible',
        transitionDelay: '0s',
      },
      false: {},
    },
  },
});

export const branchInner = style({
  listStyle: 'none',
  display: 'flex',
  flexDirection: 'column',
  minHeight: 0,
  overflow: 'hidden',
});
