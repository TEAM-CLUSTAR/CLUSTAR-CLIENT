import { useEffect, useRef } from 'react';

import { Icon } from '@cds/icon';
import { Button } from '@cds/ui';

import Callout from '@shared/components/callout/callout';

import type { Gap } from '../../../types/ai-review-panel.types';
import ReviewUserMessage from './review-user-message/review-user-message';

import * as styles from './review-chat.css';

interface ReviewChatProps {
  gap: Gap;
  onRetryQuestion: () => void;
}

const ReviewChat = ({ gap, onRetryQuestion }: ReviewChatProps) => {
  const { findingId, question, messages, status } = gap;
  const chatRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatRef.current?.scrollTo({ top: chatRef.current.scrollHeight });
  }, [findingId, messages.length, status]);

  return (
    <div ref={chatRef} className={styles.container}>
      {question && <p className={styles.aiMessage}>{question}</p>}
      {messages.map(({ messageId, role, content }) =>
        role === 'USER' ? (
          <ReviewUserMessage key={messageId} content={content} />
        ) : (
          <p key={messageId} className={styles.aiMessage}>
            {content}
          </p>
        ),
      )}
      {status === 'reading' && <p className={styles.loading}>답을 읽는 중…</p>}
      {status === 'questionFailed' && (
        <div className={styles.error}>
          <div className={styles.errorCallout}>
            <Callout
              variant="danger"
              icon={<Icon name="error" size={20} color="danger" />}
              description="질문을 만들지 못했어요. 잠시 후 다시 시도해 주세요."
            />
          </div>
          <Button
            variant="secondary"
            icon={<Icon name="ic_refresh" size={16} />}
            onClick={onRetryQuestion}
          >
            다시 시도
          </Button>
        </div>
      )}
    </div>
  );
};

export default ReviewChat;
