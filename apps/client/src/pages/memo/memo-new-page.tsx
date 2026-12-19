import { PATH } from '@router/path';
import { useLocation, useNavigate } from 'react-router';

import MemoDetail from '@pages/memo/components/memo-detail/memo-detail';

import * as styles from './memo-new-page.css';

const MemoNewPage = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const openCreatedMemo = (createdMemoId: number, title: string) => {
    navigate(`${PATH.MEMO}/${createdMemoId}`, {
      replace: true,
      state: { title },
    });
  };

  return (
    <div className={styles.pageContainer}>
      {/* '새 메모'를 다시 누르면 location.key가 바뀌어 빈 메모로 초기화된다 */}
      <MemoDetail
        key={location.key}
        memoId={null}
        onMemoCreated={openCreatedMemo}
        onDeleteMemo={() => navigate(PATH.ROOT, { replace: true })}
        onTitleChange={() => {}}
      />
    </div>
  );
};

export default MemoNewPage;
