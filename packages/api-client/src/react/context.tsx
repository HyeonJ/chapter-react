'use client';

import React, { createContext, useContext, useMemo } from 'react';
import { ChapterClient } from '../client';
import { tokenStore } from '../auth/token-store';

const ChapterClientContext = createContext<ChapterClient | null>(null);

export interface ChapterClientProviderProps {
  readonly baseUrl: string;
  readonly children: React.ReactNode;
  readonly onUnauthorized?: () => void;
}

export function ChapterClientProvider({
  baseUrl,
  children,
  onUnauthorized,
}: ChapterClientProviderProps) {
  const client = useMemo(
    () =>
      new ChapterClient({
        baseUrl,
        getAccessToken: () => tokenStore.getAccess(),
        onUnauthorized,
      }),
    [baseUrl, onUnauthorized]
  );

  return (
    <ChapterClientContext.Provider value={client}>{children}</ChapterClientContext.Provider>
  );
}

export function useChapterClient(): ChapterClient {
  const ctx = useContext(ChapterClientContext);
  if (!ctx) {
    throw new Error('useChapterClient must be used within <ChapterClientProvider>');
  }
  return ctx;
}
