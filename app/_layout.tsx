// app/_layout.tsx
import '../global.css'; 

import { Stack } from 'expo-router';
import React from 'react';
// 1. React Query import'ları
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

// 2. Query Client'ı oluştur
const queryClient = new QueryClient();

export default function AppLayout() {
  return (
    // 3. Tüm uygulamayı QueryClientProvider ile sarmala
    <QueryClientProvider client={queryClient}>
      <Stack>
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="film/[id]" options={{ headerShown: false }} />
        <Stack.Screen name="yeni-film" options={{ headerShown: false }} />
      </Stack>
    </QueryClientProvider>
  );
}