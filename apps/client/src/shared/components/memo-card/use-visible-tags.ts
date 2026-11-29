import { useLayoutEffect, useRef, useState } from 'react';

export const useVisibleTags = <T>(tags: T[]) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const measureRef = useRef<HTMLDivElement>(null);
  const tagCount = tags.length;
  const [visibleCount, setVisibleCount] = useState(tagCount);

  useLayoutEffect(() => {
    const container = containerRef.current;
    const measure = measureRef.current;
    if (!container || !measure) return;

    const calculate = () => {
      const [badge, ...chips] = Array.from(measure.children) as HTMLElement[];
      const gap = parseFloat(getComputedStyle(measure).columnGap) || 0;
      const available = container.getBoundingClientRect().width;
      const widths = chips.map((chip) => chip.getBoundingClientRect().width);
      const totalWidth =
        widths.reduce((sum, width) => sum + width, 0) +
        gap * Math.max(widths.length - 1, 0);

      if (totalWidth <= available) {
        setVisibleCount(widths.length);
        return;
      }

      const limit = available - badge.getBoundingClientRect().width - gap;
      let usedWidth = 0;
      let count = 0;
      for (const width of widths) {
        const nextWidth = usedWidth + (count > 0 ? gap : 0) + width;
        if (nextWidth > limit) break;
        usedWidth = nextWidth;
        count += 1;
      }
      setVisibleCount(count);
    };

    calculate();
    const observer = new ResizeObserver(calculate);
    observer.observe(container);
    observer.observe(measure);
    return () => observer.disconnect();
  }, [tagCount]);

  return {
    containerRef,
    measureRef,
    visibleTags: tags.slice(0, visibleCount),
    hiddenTags: tags.slice(visibleCount),
  };
};
