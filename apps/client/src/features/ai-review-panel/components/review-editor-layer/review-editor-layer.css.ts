import { globalStyle, style } from '@vanilla-extract/css';

import { color, radius, spacing } from '@cds/token/v2';

export const container = style({
  position: 'relative',
});

export const hovering = style({
  cursor: 'pointer',
});

export const preview = style({
  position: 'absolute',
  left: 0,
  right: 0,
  padding: `${spacing[12]} 0`,
  scrollMargin: '4.1rem 0 8rem',
});

export const deleteButton = style({
  position: 'absolute',
  right: '1.3rem',
  marginTop: '0.9rem',
});

export const tooltip = style({
  position: 'absolute',
  transform: `translateY(calc(-100% - ${spacing[4]}))`,
});

const HIGHLIGHT = {
  violet: [color.tag.violet_highlight, color.tag.violet_text],
  amber: [color.tag.amber_highlight, color.tag.amber_text],
  rose: [color.tag.rose_highlight, color.tag.rose_text],
} as const;

Object.entries(HIGHLIGHT).forEach(([name, [background, text]]) => {
  globalStyle(`::highlight(review-gap-${name})`, {
    backgroundColor: background,
  });
  globalStyle(`::highlight(review-gap-${name}-selected)`, {
    backgroundColor: background,
    color: text,
  });
});

globalStyle('::highlight(review-gap-dimmed)', {
  backgroundColor: color.bg.muted,
});

const INSERTED = `${container} [data-review-inserted]`;
const border = `1px solid ${color.border.default}`;

globalStyle(INSERTED, {
  paddingLeft: spacing[12],
  paddingRight: '3.6rem',
  borderLeft: border,
  borderRight: border,
});

globalStyle(`${INSERTED}:not([data-review-inserted~="first"])`, {
  marginTop: 0,
});

globalStyle(`${container} [data-review-inserted~="first"]`, {
  marginTop: spacing[8],
  paddingTop: spacing[8],
  borderTop: border,
  borderTopLeftRadius: radius.md,
  borderTopRightRadius: radius.md,
});

globalStyle(`${container} [data-review-inserted~="last"]`, {
  marginBottom: spacing[8],
  paddingBottom: spacing[8],
  borderBottom: border,
  borderBottomLeftRadius: radius.md,
  borderBottomRightRadius: radius.md,
});
