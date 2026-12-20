import { useSuspenseQuery } from '@tanstack/react-query';
import { useParams } from 'react-router';

import { MEMO_QUERY_OPTION } from '@pages/memo/apis/queries';
import MemoDetail from '@pages/memo/components/memo-detail/memo-detail';
import { toMemoDetail } from '@pages/memo/utils/memo-detail';

import * as styles from './memo-detail-page.css';

const MemoDetailPage = () => {
  const { memoId } = useParams();
  const { data: initialMemo } = useSuspenseQuery({
    ...MEMO_QUERY_OPTION.GET(Number(memoId)),
    select: toMemoDetail,
  });

  return (
    <div className={styles.pageContainer}>
      <MemoDetail key={memoId} initialMemo={initialMemo} />
    </div>
  );
};

export default MemoDetailPage;
