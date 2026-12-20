import { MarkdownEditor } from '@shared/markdown-editor';

import * as styles from './editor-section.css';

interface EditorSectionProps {
  value: string;
  onChange: (content: string) => void;
  isReadOnly: boolean;
}

const EditorSection = ({ value, onChange, isReadOnly }: EditorSectionProps) => {
  return (
    <div className={styles.container}>
      <MarkdownEditor value={value} onChange={onChange} isReadOnly={isReadOnly}>
        <MarkdownEditor.Input
          placeholder="내용을 입력해주세요."
          className={styles.input}
        />
      </MarkdownEditor>
    </div>
  );
};

export default EditorSection;
