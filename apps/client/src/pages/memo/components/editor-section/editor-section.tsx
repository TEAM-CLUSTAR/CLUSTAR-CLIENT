import { MarkdownEditor } from '@shared/markdown-editor';

import * as styles from './editor-section.css';

interface EditorSectionProps {
  value: string;
  onChange: (content: string) => void;
}

const EditorSection = ({ value, onChange }: EditorSectionProps) => {
  return (
    <div className={styles.container}>
      <MarkdownEditor value={value} onChange={onChange}>
        <MarkdownEditor.Input
          placeholder="내용을 입력해주세요."
          className={styles.input}
        />
      </MarkdownEditor>
      {/* @TODO: File 컴포넌트 리디자인 반영 */}
    </div>
  );
};

export default EditorSection;
