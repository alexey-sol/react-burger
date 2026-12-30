import Cookies from 'js-cookie';

export function isTokenExists(): boolean {
  return Boolean(Cookies.get('accessToken'));
}
