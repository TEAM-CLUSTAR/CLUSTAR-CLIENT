import { useState } from 'react';

import MemoDetail from '@pages/memo/components/memo-detail/memo-detail';
import { EMPTY_MEMO } from '@pages/memo/utils/memo-detail';

import * as styles from './memo-new-page.css';

const MemoNewPage = () => {
  const [initialMemo] = useState(() => ({
    ...EMPTY_MEMO,
    createdAt: new Date().toISOString(),
  }));

  return (
    <div className={styles.pageContainer}>
      <MemoDetail initialMemo={initialMemo} />
    </div>
  );
};

export default MemoNewPage;
