import type { ApiError, ApiResponse } from './types';

export interface ChapterClientConfig {
  /** Base URL e.g. http://127.0.0.1:8080 (no trailing slash) */
  readonly baseUrl: string;
  /** access token getter — refresh 후 새 토큰 반영을 위해 함수 형태 */
  readonly getAccessToken?: () => string | null | undefined;
  /** 401 발생 시 호출 (refresh 시도 또는 logout 처리) */
  readonly onUnauthorized?: () => void;
}

/**
 * Chapter REST 클라이언트.
 * - ApiResponse<T> envelope 자동 unwrap → T 반환
 * - { success: false } 또는 HTTP 4xx/5xx 시 ApiError 던짐
 * - Authorization Bearer 헤더 자동 첨부
 */
export class ChapterClient {
  constructor(private readonly config: ChapterClientConfig) {}

  async request<T>(
    method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE',
    path: string,
    options: { body?: unknown; query?: Record<string, string | number | undefined>; signal?: AbortSignal } = {}
  ): Promise<T> {
    const url = this.buildUrl(path, options.query);
    const headers: Record<string, string> = {};
    const token = this.config.getAccessToken?.();
    if (token) headers.Authorization = `Bearer ${token}`;
    if (options.body !== undefined) headers['Content-Type'] = 'application/json';

    const response = await fetch(url, {
      method,
      headers,
      body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
      signal: options.signal,
    });

    if (response.status === 401) {
      this.config.onUnauthorized?.();
    }

    let parsed: ApiResponse<T>;
    try {
      parsed = (await response.json()) as ApiResponse<T>;
    } catch {
      const err: ApiError = Object.assign(new Error(`Invalid JSON response from ${path}`), {
        status: response.status,
        path,
      });
      throw err;
    }

    if (!response.ok || !parsed.success) {
      const err: ApiError = Object.assign(new Error(parsed.message ?? `Request failed: ${response.status} ${path}`), {
        status: response.status,
        path,
        serverMessage: parsed.message ?? undefined,
      });
      throw err;
    }

    if (parsed.data === null || parsed.data === undefined) {
      throw Object.assign(new Error(`Empty data in successful response: ${path}`), {
        status: response.status,
        path,
      });
    }

    return parsed.data;
  }

  get<T>(path: string, query?: Record<string, string | number | undefined>, signal?: AbortSignal) {
    return this.request<T>('GET', path, { query, signal });
  }
  post<T>(path: string, body?: unknown, signal?: AbortSignal) {
    return this.request<T>('POST', path, { body, signal });
  }
  put<T>(path: string, body?: unknown, signal?: AbortSignal) {
    return this.request<T>('PUT', path, { body, signal });
  }
  delete<T>(path: string, signal?: AbortSignal) {
    return this.request<T>('DELETE', path, { signal });
  }

  private buildUrl(path: string, query?: Record<string, string | number | undefined>): string {
    const base = this.config.baseUrl.replace(/\/+$/, '');
    let url = `${base}${path.startsWith('/') ? path : `/${path}`}`;
    if (query) {
      const params = new URLSearchParams();
      for (const [k, v] of Object.entries(query)) {
        if (v === undefined || v === null || v === '') continue;
        params.append(k, String(v));
      }
      const qs = params.toString();
      if (qs) url += `?${qs}`;
    }
    return url;
  }
}
