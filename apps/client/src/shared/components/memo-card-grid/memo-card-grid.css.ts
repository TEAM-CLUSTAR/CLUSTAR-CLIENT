import { style } from '@vanilla-extract/css';

import { spacing } from '@cds/token/v2';

const MEMO_LIST_CONTAINER = 'memoList';
const LIST_MIN_WIDTH = '816px';

const columns = (count: number) => `repeat(${count}, minmax(26.4rem, 36rem))`;

export const memoListContainer = style({
  width: '100%',
  paddingInline: spacing[24],
  containerType: 'inline-size',
  containerName: MEMO_LIST_CONTAINER,
});

export const memoListGrid = style({
  display: 'grid',
  gridTemplateColumns: columns(2),
  justifyContent: 'safe center',
  gap: spacing[12],
  paddingBlock: spacing[8],

  '@container': {
    [`${MEMO_LIST_CONTAINER} (min-width: ${LIST_MIN_WIDTH})`]: {
      gridTemplateColumns: columns(3),
    },
  },
});
