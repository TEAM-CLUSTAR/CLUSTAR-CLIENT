import type { AiOption } from '@features/ai-panel/apis/type';
import type { Ref } from 'react';

import { Icon } from '@cds/icon';
import { Tooltip } from '@cds/ui';

import { MarkdownViewer } from '@shared/markdown-editor';

import UsedMemoBadge from './used-memo-badge/used-memo-badge';

import * as styles from './ai-answer.css';

const ANSWER_TITLES = {
  MERGE: 'AI 정리본',
  SUMMARY: 'AI 요약본',
  STRUCTURE: 'AI 구조화',
};

interface AiAnswerProps {
  content: string;
  option?: AiOption;
  usedMemosCount?: number;
  onRegenerate: () => void;
  onSaveToMemo: () => void;
  ref?: Ref<HTMLDivElement>;
}

const AiAnswer = ({
  content,
  option,
  usedMemosCount = 0,
  onRegenerate,
  onSaveToMemo,
  ref,
}: AiAnswerProps) => (
  <div ref={ref} className={styles.container}>
    <div className={styles.header}>
      <Icon name="ic_star" size={24} color="brand" />
      <span className={styles.title}>
        {option && option !== 'DEFAULT'
          ? ANSWER_TITLES[option]
          : ANSWER_TITLES.MERGE}
      </span>

      {usedMemosCount > 0 && <UsedMemoBadge count={usedMemosCount} />}
      <div className={styles.actions}>
        <div className={styles.actionContainer}>
          <button
            className={styles.actionButton}
            type="button"
            aria-label="다시 생성"
            onClick={onRegenerate}
          >
            <Icon name="ic_refresh" size={24} color="primary" />
          </button>
          <div className={styles.tooltip({ align: 'center' })}>
            <Tooltip title="재생성하기" />
          </div>
        </div>
        <div className={styles.actionContainer}>
          <button
            className={styles.actionButton}
            type="button"
            aria-label="메모로 저장"
            onClick={onSaveToMemo}
          >
            <Icon name="ic_save" size={24} color="primary" />
          </button>
          <div className={styles.tooltip({ align: 'end' })}>
            <Tooltip title="메모 저장하기" />
          </div>
        </div>
      </div>
    </div>
    <MarkdownViewer value={content} className={styles.content} />
  </div>
);

export default AiAnswer;
