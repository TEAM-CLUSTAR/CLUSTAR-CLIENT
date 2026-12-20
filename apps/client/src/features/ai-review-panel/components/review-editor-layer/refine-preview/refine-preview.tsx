import { useLayoutEffect, useRef, useState } from 'react';

import { Icon } from '@cds/icon';
import { IconButton } from '@cds/ui';

import * as styles from './refine-preview.css';

interface RefinePreviewProps {
  refinedText: string;
  rawText: string;
  onChange: (refinedText: string) => void;
  onClose: () => void;
}

const RefinePreview = ({
  refinedText,
  rawText,
  onChange,
  onClose,
}: RefinePreviewProps) => {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [isRawOpen, setIsRawOpen] = useState(false);

  useLayoutEffect(() => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    const resize = () => {
      textarea.style.height = 'auto';
      textarea.style.height = `${textarea.scrollHeight}px`;
    };
    resize();

    window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, [refinedText]);

  return (
    <section className={styles.container}>
      <header className={styles.header}>
        <div className={styles.titleGroup}>
          <Icon name="ic_ai_symbol" size={16} color="brand" />
          <h3 className={styles.title}>내 답을 문서 문장으로 다듬었어요</h3>
        </div>
        <IconButton icon="ic_delete" label="닫기" onClick={onClose} />
      </header>
      <label className={styles.field}>
        <span className={styles.label}>다듬은 문장</span>
        <div className={styles.inputBox}>
          <textarea
            ref={textareaRef}
            className={styles.input}
            rows={1}
            value={refinedText}
            onChange={(e) => onChange(e.target.value)}
          />
        </div>
      </label>
      <div className={styles.field}>
        <button
          type="button"
          className={styles.toggle}
          aria-expanded={isRawOpen}
          onClick={() => setIsRawOpen((prev) => !prev)}
        >
          원문 보기
          <Icon
            name={isRawOpen ? 'ic_chevron_down' : 'ic_chevron_right'}
            size={16}
            color="secondary"
          />
        </button>
        {isRawOpen && (
          <div className={styles.rawBox}>
            <span className={styles.rawLabel}>내 답 원문</span>
            <p className={styles.rawText}>{rawText}</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default RefinePreview;
