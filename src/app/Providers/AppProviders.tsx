
import { type ReactNode } from "react";

import {
  QueryClient,
  QueryClientProvider,
} from "@tanstack/react-query";

import { BrowserRouter } from "react-router-dom";

import { AuthProvider } from "../../context/AuthContext";
import ServerConnectionGuard from "../../components/feedback/ServerConnectionGuard";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
      staleTime: 1000 * 60 * 5,
    },
  },
});

interface AppProvidersProps {
  children: ReactNode;
}

function AppProviders({ children }: AppProvidersProps) {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <BrowserRouter>
          <ServerConnectionGuard>
            {children}
          </ServerConnectionGuard>
        </BrowserRouter>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default AppProviders;
