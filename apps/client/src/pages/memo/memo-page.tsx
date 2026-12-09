import { useEffect, useRef } from 'react';
import { PATH } from '@router/path';
import { useLocation, useNavigate, useParams } from 'react-router';

import MemoDetail from '@pages/memo/components/memo-detail/memo-detail';

import {
  getMemoTabId,
  useMemoTabs,
} from '@shared/components/memo-tab-bar/memo-tab-context';

import * as styles from './memo-page.css';

type LocationState = {
  title?: string;
  openTagPopover?: boolean;
  editorKey?: string;
};

const MemoPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { memoId: memoIdParam } = useParams();
  const { tabs, openMemoTab, closeTab, renameTab } = useMemoTabs();

  const state = location.state as LocationState | null;
  const memoId = memoIdParam === undefined ? null : Number(memoIdParam);
  const activeTabId = memoId === null ? null : getMemoTabId(memoId);
  const editorKey =
    state?.editorKey ?? (memoId === null ? location.key : String(memoId));

  const ensuredTabIdRef = useRef<string | null>(null);
  useEffect(() => {
    if (
      memoId === null ||
      activeTabId === null ||
      ensuredTabIdRef.current === activeTabId
    ) {
      return;
    }
    ensuredTabIdRef.current = activeTabId;

    if (tabs.some((tab) => tab.tabId === activeTabId)) {
      return;
    }
    openMemoTab(memoId, state?.title ?? '');
  }, [activeTabId, memoId, tabs, state, openMemoTab]);

  const openCreatedMemo = (createdMemoId: number, title: string) => {
    navigate(`${PATH.MEMOS}/${createdMemoId}`, {
      replace: true,
      state: { title, editorKey } satisfies LocationState,
    });
  };

  return (
    <div className={styles.pageContainer}>
      <MemoDetail
        key={editorKey}
        memoId={memoId}
        onMemoCreated={openCreatedMemo}
        onDeleteMemo={() => {
          if (activeTabId !== null) {
            closeTab(activeTabId, false);
          }
          navigate(PATH.MEMOS, { replace: true });
        }}
        onTitleChange={(title) => {
          if (activeTabId !== null) {
            renameTab(activeTabId, title);
          }
        }}
        defaultTagPopoverOpen={state?.openTagPopover ?? false}
      />
    </div>
  );
};

export default MemoPage;
