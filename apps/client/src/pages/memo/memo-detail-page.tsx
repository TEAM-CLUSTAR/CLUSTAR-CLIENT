import { useEffect, useRef } from 'react';
import { PATH } from '@router/path';
import { useQuery } from '@tanstack/react-query';
import { useLocation, useNavigate, useParams } from 'react-router';

import { useGetMemo } from '@pages/memo/apis/queries';
import MemoDetail from '@pages/memo/components/memo-detail/memo-detail';

import {
  getMemoTabId,
  useMemoTabs,
} from '@shared/components/memo-tab-bar/memo-tab-context';

import * as styles from './memo-detail-page.css';

type LocationState = {
  title?: string;
};

const MemoDetailPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { memoId: memoIdParam } = useParams();
  const { tabs, openMemoTab, closeTab, renameTab } = useMemoTabs();

  const state = location.state as LocationState | null;
  const memoId = Number(memoIdParam);
  const activeTabId = getMemoTabId(memoId);

  const { data: savedTitle } = useQuery({
    ...useGetMemo(memoId),
    select: (response) => response.data?.title,
  });
  const tabTitle = state?.title ?? savedTitle;

  const ensuredTabIdRef = useRef<string | null>(null);
  useEffect(() => {
    if (ensuredTabIdRef.current === activeTabId || tabTitle === undefined) {
      return;
    }
    ensuredTabIdRef.current = activeTabId;

    if (tabs.some((tab) => tab.tabId === activeTabId)) {
      return;
    }
    openMemoTab(memoId, tabTitle);
  }, [activeTabId, memoId, tabs, tabTitle, openMemoTab]);

  return (
    <div className={styles.pageContainer}>
      <MemoDetail
        key={memoId}
        memoId={memoId}
        // 이미 저장된 메모라 새로 생성될 일이 없다
        onMemoCreated={() => {}}
        onDeleteMemo={() => {
          closeTab(activeTabId, false);
          navigate(PATH.ROOT, { replace: true });
        }}
        onTitleChange={(title) => renameTab(activeTabId, title)}
      />
    </div>
  );
};

export default MemoDetailPage;
