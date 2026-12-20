import { useLayoutEffect, useRef, useState } from 'react';

import { Icon } from '@cds/icon';

import * as styles from './review-user-message.css';

interface ReviewUserMessageProps {
  content: string;
}

const ReviewUserMessage = ({ content }: ReviewUserMessageProps) => {
  const contentRef = useRef<HTMLParagraphElement>(null);
  const [hasToggle, setHasToggle] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  useLayoutEffect(() => {
    const textEl = contentRef.current;
    if (!textEl) return;

    setHasToggle(textEl.scrollHeight > textEl.clientHeight);
  }, []);

  return (
    <div className={styles.container}>
      <p ref={contentRef} className={styles.content({ isExpanded })}>
        {content}
      </p>
      {hasToggle && (
        <button
          type="button"
          className={styles.toggleButton}
          aria-expanded={isExpanded}
          onClick={() => setIsExpanded((prev) => !prev)}
        >
          {isExpanded ? '접기' : '전체보기'}
          <Icon
            name={isExpanded ? 'ic_chevron_up' : 'ic_chevron_down'}
            size={20}
            color="secondary"
          />
        </button>
      )}
    </div>
  );
};

export default ReviewUserMessage;
