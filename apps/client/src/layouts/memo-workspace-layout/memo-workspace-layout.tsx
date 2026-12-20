import { useState } from 'react';
import { Outlet } from 'react-router';

import MemoTabBar from '@shared/components/memo-tab-bar/memo-tab-bar';

import * as styles from './memo-workspace-layout.css';

const MemoWorkspaceLayout = () => {
  const [sidePanelSlot, setSidePanelSlot] = useState<HTMLElement | null>(null);

  return (
    <div className={styles.workspace}>
      <div className={styles.main}>
        <MemoTabBar />
        <div className={styles.content}>
          <Outlet context={sidePanelSlot} />
        </div>
      </div>
      <div ref={setSidePanelSlot} className={styles.sidePanelSlot} />
    </div>
  );
};

export default MemoWorkspaceLayout;
