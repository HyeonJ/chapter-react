/**
 * 브라우저 localStorage 기반 토큰 저장소.
 * 보안: production 에선 HttpOnly cookie 사용 검토. 본 데모는 localStorage.
 *
 * SSR 안전: typeof window 체크.
 */

const ACCESS_KEY = 'chapter:access-token';
const REFRESH_KEY = 'chapter:refresh-token';
const USER_KEY = 'chapter:user';

export interface StoredUser {
  readonly userId: number;
  readonly email: string;
  readonly name: string;
  readonly role: 'USER' | 'ADMIN';
}

export const tokenStore = {
  getAccess(): string | null {
    if (typeof window === 'undefined') return null;
    return window.localStorage.getItem(ACCESS_KEY);
  },
  getRefresh(): string | null {
    if (typeof window === 'undefined') return null;
    return window.localStorage.getItem(REFRESH_KEY);
  },
  getUser(): StoredUser | null {
    if (typeof window === 'undefined') return null;
    const raw = window.localStorage.getItem(USER_KEY);
    if (!raw) return null;
    try {
      return JSON.parse(raw) as StoredUser;
    } catch {
      return null;
    }
  },
  set(access: string, refresh: string, user: StoredUser): void {
    if (typeof window === 'undefined') return;
    window.localStorage.setItem(ACCESS_KEY, access);
    window.localStorage.setItem(REFRESH_KEY, refresh);
    window.localStorage.setItem(USER_KEY, JSON.stringify(user));
  },
  clear(): void {
    if (typeof window === 'undefined') return;
    window.localStorage.removeItem(ACCESS_KEY);
    window.localStorage.removeItem(REFRESH_KEY);
    window.localStorage.removeItem(USER_KEY);
  },
};
