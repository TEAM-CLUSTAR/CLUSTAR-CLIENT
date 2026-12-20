import { recipe } from '@vanilla-extract/recipes';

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

export const branchInner = recipe({
  base: {
    minHeight: 0,
    overflow: 'hidden',
  },
  variants: {
    variant: {
      menu: {},
      // 펼침 버튼 가운데에 세로선이 오도록 맞춘 값
      checkbox: { paddingLeft: '0.2rem' },
    },
  },
});
