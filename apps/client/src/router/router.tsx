import {
  createBrowserRouter,
  type LoaderFunctionArgs,
  redirect,
} from 'react-router';

import LoginCallbackPage from '@pages/login-callback/login-callback-page';

import ErrorFallback from '@shared/components/error-fallback/error-fallback';
import NotFound from '@shared/components/not-found/not-found';

import { logoutAction } from './actions/logout-action';
import {
  HomePage,
  LoginPage,
  MemoDetailPage,
  MemoNewPage,
  TrashPage,
} from './lazy';
import { privateLoader, publicLoader } from './loaders/auth-loaders';
import { PATH } from './path';
import DashboardRoute from './routes/dashboard-route';
import MemoWorkspaceRoute from './routes/memo-workspace-route';
import PrivateRoute from './routes/private-route';
import RootRoute from './routes/root-route';

export const router = createBrowserRouter([
  {
    path: PATH.ROOT,
    Component: RootRoute,
    ErrorBoundary: ErrorFallback,
    children: [
      {
        loader: publicLoader,
        children: [
          {
            path: PATH.LOGIN,
            Component: LoginPage,
          },
          {
            path: PATH.LOGIN_CALLBACK,
            Component: LoginCallbackPage,
          },
        ],
      },
      {
        path: PATH.LOGOUT,
        action: logoutAction,
        loader: () => redirect(PATH.ROOT),
      },
      {
        loader: privateLoader,
        Component: PrivateRoute,
        children: [
          {
            Component: DashboardRoute,
            children: [
              {
                path: 'memos/:memoId?',
                loader: ({ params, request }: LoaderFunctionArgs) => {
                  const { search } = new URL(request.url);
                  return redirect(
                    params.memoId === undefined
                      ? `${PATH.ROOT}${search}`
                      : `${PATH.MEMO}/${params.memoId}${search}`,
                  );
                },
              },
              {
                Component: MemoWorkspaceRoute,
                children: [
                  { index: true, Component: HomePage },
                  {
                    path: PATH.MEMO,
                    children: [
                      { index: true, loader: () => redirect(PATH.ROOT) },
                      { path: 'new', Component: MemoNewPage },
                      { path: ':memoId', Component: MemoDetailPage },
                    ],
                  },
                  {
                    path: PATH.TRASH,
                    Component: TrashPage,
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        path: '*',
        Component: NotFound,
      },
    ],
  },
]);
