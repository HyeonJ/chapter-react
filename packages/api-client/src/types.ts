/** Chapter API 응답 envelope (Spring 의 ApiResponse<T>). */
export interface ApiResponse<T> {
  readonly success: boolean;
  readonly data: T | null;
  readonly message?: string | null;
}

export interface ApiError extends Error {
  readonly status: number;
  readonly path?: string;
  readonly serverMessage?: string;
}

// 도메인 타입 — Spring DTO 와 1:1 매칭

export interface User {
  readonly id: number;
  readonly email: string;
  readonly name: string;
  readonly role: 'USER' | 'ADMIN';
  readonly createdAt: string;
  readonly updatedAt: string;
}

export type BookCoverColor = 'terra' | 'deepRed' | 'sage' | 'ink' | 'olive' | 'slate';

export interface Book {
  readonly id: number;
  readonly title: string;
  readonly author: string;
  readonly publisher: string;
  readonly price: number;
  readonly color: BookCoverColor;
  readonly subject: string;
  readonly stock: number;
  readonly isBestseller: boolean;
  readonly createdAt: string;
  readonly updatedAt: string;
}

export interface OrderItem {
  readonly id: number;
  readonly orderId: number;
  readonly bookId: number;
  readonly quantity: number;
  readonly price: number;
  readonly bookTitle?: string;
  readonly bookColor?: BookCoverColor;
}

export type OrderStatus = 'PENDING' | 'COMPLETED' | 'REFUNDED' | 'CANCELLED';

export interface Order {
  readonly id: number;
  readonly orderNo: string;
  readonly userId: number;
  readonly totalPrice: number;
  readonly status: OrderStatus;
  readonly paymentMethod: string;
  readonly createdAt: string;
  readonly updatedAt: string;
  readonly items?: ReadonlyArray<OrderItem>;
}

export interface PageResult<T> {
  readonly items: ReadonlyArray<T>;
  readonly total: number;
  readonly page: number;
  readonly size: number;
}

// Auth

export interface TokenPair {
  readonly accessToken: string;
  readonly refreshToken: string;
  readonly userId: number;
  readonly email: string;
  readonly name: string;
  readonly role: 'USER' | 'ADMIN';
}

export interface LoginRequest {
  readonly email: string;
  readonly password: string;
}

export interface RegisterRequest {
  readonly email: string;
  readonly password: string;
  readonly name: string;
}

export interface CreateOrderRequest {
  readonly items: ReadonlyArray<{ bookId: number; quantity: number }>;
  readonly paymentMethod: 'CARD' | 'KAKAOPAY' | 'NAVERPAY' | 'BANK';
}
