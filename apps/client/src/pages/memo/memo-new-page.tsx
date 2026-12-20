import MemoDetail from '@pages/memo/components/memo-detail/memo-detail';
import { EMPTY_MEMO } from '@pages/memo/utils/memo-detail';

import * as styles from './memo-new-page.css';

const MemoNewPage = () => {
  return (
    <div className={styles.pageContainer}>
      <MemoDetail initialMemo={EMPTY_MEMO} />
    </div>
  );
};

export default MemoNewPage;
