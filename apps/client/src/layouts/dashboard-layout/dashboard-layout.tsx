import { ReactNode } from 'react';
import { AiPanelProvider } from '@features/ai-panel';
import { Sidebar, SidebarProvider } from '@features/sidebar';
import { useLocation } from 'react-router';

import { ToastContainer } from '@cds/ui';

import { MemoTabProvider } from '@shared/components/memo-tab-bar/memo-tab-context';

import * as styles from './dashboard-layout.css';

interface DashboardLayoutProps {
  children: ReactNode;
}

const DashboardLayout = ({ children }: DashboardLayoutProps) => {
  const location = useLocation();

  return (
    <SidebarProvider>
      <MemoTabProvider>
        <AiPanelProvider>
          <div className={styles.root}>
            <div className={styles.content}>
              <Sidebar />
              <div className={styles.mainContent}>{children}</div>
            </div>
          </div>
          <ToastContainer resetKey={location.key} />
        </AiPanelProvider>
      </MemoTabProvider>
    </SidebarProvider>
  );
};

export default DashboardLayout;
