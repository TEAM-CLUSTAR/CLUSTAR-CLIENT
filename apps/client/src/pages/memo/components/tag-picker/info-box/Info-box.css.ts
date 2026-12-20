import { recipe } from '@vanilla-extract/recipes';

import { color, spacing, typography } from '@cds/token/v2';

export const container = recipe({
  base: {
    display: 'flex',
    alignItems: 'center',
    padding: `0 ${spacing[8]}`,
    gap: spacing[8],
    height: '3.6rem',
  },
  variants: {
    type: {
      create: {
        ':hover': { backgroundColor: color.bg.hover },
      },
      error: {},
    },
  },
});

export const message = recipe({
  base: {
    ...typography.label_md,
    textOverflow: 'ellipsis',
  },
  variants: {
    type: {
      create: {
        color: color.text.brand,
      },
      error: {
        color: color.text.danger,
      },
    },
  },
});
