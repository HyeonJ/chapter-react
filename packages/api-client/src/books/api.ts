import type { ChapterClient } from '../client';
import type { Book, PageResult } from '../types';

export interface BookListQuery {
  readonly subject?: string;
  readonly publisher?: string;
  readonly page?: number;
  readonly size?: number;
}

export const booksApi = (client: ChapterClient) => ({
  list: (q: BookListQuery = {}) =>
    client.get<PageResult<Book>>('/api/v1/books', {
      subject: q.subject,
      publisher: q.publisher,
      page: q.page,
      size: q.size,
    }),
  get: (id: number) => client.get<Book>(`/api/v1/books/${id}`),
  bestsellers: (limit: number = 10) =>
    client.get<ReadonlyArray<Book>>('/api/v1/books/bestsellers', { limit }),
});
