import type { ChapterClient } from '../client';
import type { CreateOrderRequest, Order, PageResult } from '../types';

export const ordersApi = (client: ChapterClient) => ({
  create: (req: CreateOrderRequest) => client.post<Order>('/api/v1/orders', req),
  myOrders: (page: number = 1, size: number = 20) =>
    client.get<PageResult<Order>>('/api/v1/orders', { page, size }),
  get: (id: number) => client.get<Order>(`/api/v1/orders/${id}`),
});
