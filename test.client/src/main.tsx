import { StrictMode } from 'react'
import axios from "axios";
import { createRoot } from 'react-dom/client'
import {
  QueryCache,
  QueryClient,
  QueryClientProvider,
} from "@tanstack/react-query";
import { RouterProvider, createRouter } from '@tanstack/react-router';
import { routeTree } from './routeTree.gen'
import './index.css'
import { RouteError } from './components/error/route-error';
import { RoutePending } from './components/info/route-pending';

// Theme 
import { ThemeProvider } from './components/theme/theme-provider';

// Query
const queryClient = new QueryClient({
  queryCache: new QueryCache({
    onError: async (error) => {
      if (axios.isAxiosError(error) && error.response?.status === 401) {
        queryClient.removeQueries();
        router.navigate({ to: "/login" });
      }
    }
  }),
  defaultOptions: {
    queries: {
      // Don't retry 401 errors
      retry: (failureCount, error) => {
        if (axios.isAxiosError(error) && error.response?.status === 401) {
          return false;
        }
        return failureCount < 3;
      },
    },
  }
});

// Router
const router = createRouter({ 
  routeTree,
  context: {queryClient},
  defaultErrorComponent: RouteError, 
  defaultPendingComponent: RoutePending
});

declare module '@tanstack/react-router' {
    interface Register {
        router: typeof router
    }
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider>
      <QueryClientProvider client={queryClient}>
        <RouterProvider router={router} />
      </QueryClientProvider>
    </ThemeProvider>
  </StrictMode>,
)
