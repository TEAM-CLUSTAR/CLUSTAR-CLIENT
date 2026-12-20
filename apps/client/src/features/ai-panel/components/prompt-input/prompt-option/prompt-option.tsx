import { PromptInputValueType } from '@features/ai-panel/types/ai-panel.types';

import { Tooltip } from '@cds/ui';

import PromptOptionItem from './prompt-option-item';

import * as styles from './prompt-option.css';

const OPTIONS = [
  {
    id: 'MERGE',
    iconName: 'ic_breif',
    title: '정리본',
    description: '여러 메모를 하나의 문서로 정리',
  },
  {
    id: 'SUMMARY',
    iconName: 'ic_summary',
    title: '요약본',
    description: '핵심만 간단 정리',
  },
  {
    id: 'STRUCTURE',
    iconName: 'ic_structure',
    title: '구조화',
    description: '아웃라인과 논리 구조 설계',
  },
] as const;

interface PromptOptionProps {
  selectedOptionId: PromptInputValueType['option'];
  onOptionSelect: (optionId: PromptInputValueType['option']) => void;
  disabled?: boolean;
}

const PromptOption = ({
  selectedOptionId,
  onOptionSelect,
  disabled = false,
}: PromptOptionProps) => {
  return (
    <div className={styles.container}>
      {OPTIONS.map(({ id, iconName, title, description }) => (
        <Tooltip key={id} text={`${title}: ${description}`} align="start">
          <PromptOptionItem
            iconName={iconName}
            isSelected={selectedOptionId === id}
            onClick={() => onOptionSelect(id)}
            aria-pressed={selectedOptionId === id}
            aria-label={title}
            disabled={disabled}
          />
        </Tooltip>
      ))}
    </div>
  );
};

export default PromptOption;
