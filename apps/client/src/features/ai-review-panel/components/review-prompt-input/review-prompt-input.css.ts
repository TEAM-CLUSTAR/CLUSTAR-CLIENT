import { style } from '@vanilla-extract/css';
import { recipe } from '@vanilla-extract/recipes';

import { color, radius, spacing, typography } from '@cds/token/v2';

export const container = recipe({
  base: {
    display: 'flex',
    flexDirection: 'column',
    gap: spacing[12],
    padding: spacing[12],
    borderRadius: radius.lg,
    border: `1.5px solid ${color.border.default}`,
    backgroundColor: color.bg.canvas,

    selectors: {
      '&:has(textarea:focus)': {
        borderColor: color.border.focus,
      },
    },
  },
  variants: {
    isReady: {
      true: { borderColor: color.border.focus },
    },
    disabled: {
      true: { backgroundColor: color.bg.subtle },
    },
  },
});

export const textarea = style({
  ...typography.body_md,
  minHeight: '6.6rem',
  maxHeight: '13.2rem',
  paddingRight: spacing[8],
  outline: 'none',
  resize: 'none',
  backgroundColor: 'transparent',
  color: color.text.primary,

  selectors: {
    '&::placeholder': {
      color: color.text.tertiary,
    },
    '&:disabled, &:disabled::placeholder': {
      color: color.text.disabled,
    },
  },
});

export const sendButton = style({
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  alignSelf: 'flex-end',
  width: '3.2rem',
  height: '3.2rem',
  borderRadius: radius.md,
  backgroundColor: color.bg.brand,
  color: color.icon.inverse,

  ':hover': {
    backgroundColor: color.bg.brand_hover,
  },
  ':active': {
    backgroundColor: color.bg.brand_pressed,
  },
  ':disabled': {
    backgroundColor: color.bg.muted,
    color: color.icon.disabled,
    cursor: 'not-allowed',
  },
});

export const stopButton = style({
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  alignSelf: 'flex-end',
  width: '3.2rem',
  height: '3.2rem',
  borderRadius: radius.md,
  backgroundColor: color.bg.inverse,
});

export const stopIcon = style({
  width: '1rem',
  height: '1rem',
  borderRadius: '0.2rem',
  backgroundColor: color.icon.inverse,
});
