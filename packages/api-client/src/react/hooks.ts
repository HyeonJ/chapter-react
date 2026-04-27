'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { adminApi, type BookForm } from '../admin/api';
import { authApi } from '../auth/api';
import { tokenStore, type StoredUser } from '../auth/token-store';
import { booksApi, type BookListQuery } from '../books/api';
import { ordersApi } from '../orders/api';
import type { CreateOrderRequest, LoginRequest, TokenPair } from '../types';
import { useChapterClient } from './context';

// ─── Auth ──────────────────────────────────────────────────────

export function useLogin() {
  const client = useChapterClient();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (req: LoginRequest) => authApi(client).login(req),
    onSuccess: (token: TokenPair) => {
      const storedUser: StoredUser = {
        userId: token.userId,
        email: token.email,
        name: token.name,
        role: token.role,
      };
      tokenStore.set(token.accessToken, token.refreshToken, storedUser);
      qc.invalidateQueries({ queryKey: ['me'] });
    },
  });
}

export function useLogout() {
  const client = useChapterClient();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async () => {
      const refresh = tokenStore.getRefresh();
      try {
        await authApi(client).logout(refresh ?? undefined);
      } catch {
        // logout failure 는 무시 — local 정리만
      }
      tokenStore.clear();
    },
    onSuccess: () => {
      qc.clear();
    },
  });
}

export function useMe(enabled: boolean = true) {
  const client = useChapterClient();
  return useQuery({
    queryKey: ['me'],
    queryFn: () => authApi(client).me(),
    enabled,
    staleTime: 60_000,
  });
}

// ─── Books ──────────────────────────────────────────────────────

export function useBooks(query: BookListQuery = {}) {
  const client = useChapterClient();
  return useQuery({
    queryKey: ['books', query],
    queryFn: () => booksApi(client).list(query),
    staleTime: 60_000,
  });
}

export function useBook(id: number | null | undefined) {
  const client = useChapterClient();
  return useQuery({
    queryKey: ['books', id],
    queryFn: () => booksApi(client).get(id as number),
    enabled: id !== null && id !== undefined,
    staleTime: 60_000,
  });
}

export function useBestsellers(limit: number = 10) {
  const client = useChapterClient();
  return useQuery({
    queryKey: ['books', 'bestsellers', limit],
    queryFn: () => booksApi(client).bestsellers(limit),
    staleTime: 60_000,
  });
}

// ─── Orders ─────────────────────────────────────────────────────

export function useMyOrders(page: number = 1, size: number = 20) {
  const client = useChapterClient();
  return useQuery({
    queryKey: ['orders', 'mine', page, size],
    queryFn: () => ordersApi(client).myOrders(page, size),
  });
}

export function useCreateOrder() {
  const client = useChapterClient();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (req: CreateOrderRequest) => ordersApi(client).create(req),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['orders'] }),
  });
}

// ─── Admin ──────────────────────────────────────────────────────

export function useAdminUsers(page: number = 1, size: number = 20) {
  const client = useChapterClient();
  return useQuery({
    queryKey: ['admin', 'users', page, size],
    queryFn: () => adminApi(client).users.list({ page, size }),
  });
}

export function useAdminOrders(page: number = 1, size: number = 20) {
  const client = useChapterClient();
  return useQuery({
    queryKey: ['admin', 'orders', page, size],
    queryFn: () => adminApi(client).orders.list({ page, size }),
  });
}

export function useCreateBook() {
  const client = useChapterClient();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (form: BookForm) => adminApi(client).books.create(form),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['books'] }),
  });
}

export function useUpdateBook() {
  const client = useChapterClient();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, form }: { id: number; form: BookForm }) =>
      adminApi(client).books.update(id, form),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['books'] }),
  });
}

export function useDeleteBook() {
  const client = useChapterClient();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => adminApi(client).books.delete(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['books'] }),
  });
}
