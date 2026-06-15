import "../../global.css";

import React, { useEffect } from "react";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import "../i18n";
import { ErrorBoundary } from "../components/shared/ErrorBoundary";
import { useUserStore } from "../store/userStore";
import { useLanguageStore } from "../store/languageStore";
import { Colors } from "../constants/colors";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 2,
      staleTime: 1000 * 60 * 5,
    },
  },
});

export default function RootLayout() {
  const loadUser = useUserStore((s) => s.loadUser);
  const loadLanguage = useLanguageStore((s) => s.loadLanguage);

  useEffect(() => {
    // stores now load from index.tsx — nothing needed here
  }, []);

  return (
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <StatusBar style="dark" />
        <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: Colors.background } }}>
          <Stack.Screen name="index" />
          <Stack.Screen name="onboarding" />
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="rashi/[id]" />
          <Stack.Screen name="match" />
          <Stack.Screen name="kundli/result" />
          <Stack.Screen name="privacy" />
          <Stack.Screen name="terms" />
        </Stack>
      </QueryClientProvider>
    </ErrorBoundary>
  );
}
