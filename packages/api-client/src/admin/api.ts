import type { ChapterClient } from '../client';
import type { Book, BookCoverColor, Order, PageResult, User } from '../types';

export interface AdminUserListQuery {
  readonly role?: 'USER' | 'ADMIN';
  readonly page?: number;
  readonly size?: number;
}

export interface AdminOrderListQuery {
  readonly status?: 'PENDING' | 'COMPLETED' | 'REFUNDED' | 'CANCELLED';
  readonly page?: number;
  readonly size?: number;
}

export interface BookForm {
  readonly title: string;
  readonly author: string;
  readonly publisher: string;
  readonly price: number;
  readonly color: BookCoverColor;
  readonly subject: string;
  readonly stock: number;
  readonly isBestseller: boolean;
}

export const adminApi = (client: ChapterClient) => ({
  users: {
    list: (q: AdminUserListQuery = {}) =>
      client.get<PageResult<User>>('/api/v1/admin/users', {
        role: q.role,
        page: q.page,
        size: q.size,
      }),
  },
  orders: {
    list: (q: AdminOrderListQuery = {}) =>
      client.get<PageResult<Order>>('/api/v1/admin/orders', {
        status: q.status,
        page: q.page,
        size: q.size,
      }),
  },
  books: {
    create: (form: BookForm) => client.post<Book>('/api/v1/admin/books', form),
    update: (id: number, form: BookForm) => client.put<Book>(`/api/v1/admin/books/${id}`, form),
    delete: (id: number) => client.delete<{ deleted: number }>(`/api/v1/admin/books/${id}`),
  },
});
