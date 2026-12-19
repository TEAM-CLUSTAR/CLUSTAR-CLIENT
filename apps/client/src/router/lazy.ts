import { lazy } from 'react';

export const MemoNewPage = lazy(() => import('@pages/memo/memo-new-page'));
export const MemoDetailPage = lazy(
  () => import('@pages/memo/memo-detail-page'),
);
export const LoginPage = lazy(() => import('@pages/login/login-page'));
export const HomePage = lazy(() => import('@pages/home/home-page'));
export const TrashPage = lazy(() => import('@pages/trash/trash-page'));
