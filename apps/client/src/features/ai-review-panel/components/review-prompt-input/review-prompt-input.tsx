import { KeyboardEvent, useLayoutEffect, useRef } from 'react';

import { Icon } from '@cds/icon';

import * as styles from './review-prompt-input.css';

interface ReviewPromptInputProps {
  value: string;
  placeholder: string;
  isGenerating?: boolean;
  disabled?: boolean;
  onChange: (value: string) => void;
  onSubmit: () => void;
  onStop: () => void;
}

const ReviewPromptInput = ({
  value,
  placeholder,
  isGenerating = false,
  disabled = false,
  onChange,
  onSubmit,
  onStop,
}: ReviewPromptInputProps) => {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const canSend = value.trim().length > 0 && !isGenerating;

  useLayoutEffect(() => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    textarea.style.height = 'auto';
    textarea.style.height = `${textarea.scrollHeight}px`;
  }, [value]);

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key !== 'Enter' || e.shiftKey || e.nativeEvent.isComposing) return;

    e.preventDefault();
    if (canSend) onSubmit();
  };

  return (
    <div className={styles.container({ isReady: canSend, disabled })}>
      <textarea
        ref={textareaRef}
        className={styles.textarea}
        value={value}
        placeholder={placeholder}
        maxLength={1000}
        disabled={disabled || isGenerating}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={handleKeyDown}
      />
      {isGenerating ? (
        <button
          type="button"
          className={styles.stopButton}
          aria-label="중지"
          onClick={onStop}
        >
          <span className={styles.stopIcon} />
        </button>
      ) : (
        <button
          type="button"
          className={styles.sendButton}
          aria-label="보내기"
          disabled={!canSend}
          onClick={onSubmit}
        >
          <Icon name="ic_send" size={20} style={{ color: 'inherit' }} />
        </button>
      )}
    </div>
  );
};

export default ReviewPromptInput;
