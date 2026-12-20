import { Icon } from '@cds/icon';
import { Button, IconButton } from '@cds/ui';

import type { GapStatus } from '../../types/ai-review-panel.types';

import * as styles from './reflect-bar.css';

const MESSAGE: Partial<Record<GapStatus | 'reviewing', string>> = {
  reviewing: '글을 검토하고 있어요…',
  answering: '이 답으로 문서 문장을 다듬을 수 있어요',
  refining: '문장을 다듬고 있어요…',
  previewing: '다듬은 문장을 문서에서 확인해 주세요',
  applied: '본문에 넣었어요',
};

interface ReflectBarProps {
  status: GapStatus | 'reviewing';
  isInsertDisabled?: boolean;
  onCancel?: () => void;
  onReflect?: () => void;
  onInsert?: () => void;
  onUndoReflect?: () => void;
  onNextGap?: () => void;
}

const ReflectBar = ({
  status,
  isInsertDisabled,
  onCancel,
  onReflect,
  onInsert,
  onUndoReflect,
  onNextGap,
}: ReflectBarProps) => {
  const message = MESSAGE[status];
  if (!message) return null;

  const isApplied = status === 'applied';

  return (
    <div className={styles.container}>
      <Icon
        name={isApplied ? 'ic_success' : 'ai_symbol'}
        size={16}
        color={isApplied ? 'brand' : 'primary'}
      />
      <p className={styles.message}>{message}</p>
      {isApplied && (
        <IconButton
          icon="undo"
          label="되돌리기"
          tooltipPosition="top"
          onClick={onUndoReflect}
        />
      )}
      <div className={styles.actions}>
        {(status === 'reviewing' || status === 'refining') && (
          <Button variant="ghost" onClick={onCancel}>
            중지
          </Button>
        )}
        {status === 'answering' && (
          <Button onClick={onReflect}>반영하기</Button>
        )}
        {status === 'previewing' && (
          <>
            <Button variant="ghost" onClick={onCancel}>
              취소
            </Button>
            <Button
              variant="neutral"
              disabled={isInsertDisabled}
              onClick={onInsert}
            >
              넣기
            </Button>
          </>
        )}
        {isApplied && (
          <Button variant="neutral" onClick={onNextGap}>
            다음 빈틈
          </Button>
        )}
      </div>
    </div>
  );
};

export default ReflectBar;
