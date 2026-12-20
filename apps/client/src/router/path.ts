export const PATH = {
  ROOT: '/',
  LOGIN: '/login',
  LOGOUT: '/logout',
  LOGIN_CALLBACK: '/oauth/callback',
  MEMO: '/memo',
  MEMO_NEW: '/memo/new',
  MEMO_DETAIL: '/memo/:memoId',
  STRUCTURE: '/structure',
  TRASH: '/trash',
} as const;

export type Routes = (typeof PATH)[keyof typeof PATH];
