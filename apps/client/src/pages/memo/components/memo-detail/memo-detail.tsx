import { useMemoAutoSave } from '@pages/memo/hooks/use-memo-auto-save';
import { MemoType } from '@pages/memo/types/memo-type';

import { formatDateTime } from '@shared/utils/format-date';

import EditorSection from '../editor-section/editor-section';
import MetaSection from '../meta-section/meta-section';

import * as styles from './memo-detail.css';

interface MemoDetailProps {
  initialMemo: MemoType;
}

const MemoDetail = ({ initialMemo }: MemoDetailProps) => {
  const { memo, editMemo } = useMemoAutoSave({
    memoId: initialMemo.memoId,
    savedMemo: initialMemo,
  });

  return (
    <div className={styles.container}>
      {/* @TODO: headerSection 구현 
      <HeaderSection /> */}
      <MetaSection
        title={memo.title}
        onChangeTitle={(title) => editMemo({ title })}
        createAt={formatDateTime(memo.createdAt)}
        tagList={memo.tagList}
        //@TODO: tag-dropdown open 로직 연결
        onTagClick={() => {}}
      />
      <EditorSection
        value={memo.content}
        onChange={(content) => editMemo({ content })}
      />
      {/* @TODO: Footer 구현 */}
    </div>
  );
};

export default MemoDetail;
