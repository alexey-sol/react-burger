import Cookies from 'js-cookie';

import { BASE_URL } from './const';
import { request } from './request';

import type { RefreshTokenResponse } from '@/services/auth-api/types';

export const refreshToken = async (): Promise<RefreshTokenResponse> => {
  const refreshData = await request<RefreshTokenResponse>(`${BASE_URL}/api/auth/token`, {
    body: JSON.stringify({ token: localStorage.getItem('refreshToken') }),
  });

  Cookies.set('accessToken', refreshData.accessToken);
  localStorage.setItem('refreshToken', refreshData.refreshToken);

  return refreshData;
};
