import type { ChapterClient } from '../client';
import type { LoginRequest, RegisterRequest, TokenPair, User } from '../types';

export const authApi = (client: ChapterClient) => ({
  login: (req: LoginRequest) => client.post<TokenPair>('/api/v1/auth/login', req),
  register: (req: RegisterRequest) => client.post<TokenPair>('/api/v1/auth/register', req),
  refresh: (refreshToken: string) =>
    client.post<TokenPair>('/api/v1/auth/refresh', { refreshToken }),
  logout: (refreshToken?: string) =>
    client.post<{ loggedOut: boolean }>('/api/v1/auth/logout', refreshToken ? { refreshToken } : undefined),
  me: () => client.get<User>('/api/v1/auth/me'),
});
