import { QueryClient } from '@tanstack/react-query';
import { Outlet, createRootRouteWithContext } from '@tanstack/react-router';

// Root unauthenticated route
export const Route = createRootRouteWithContext<{ queryClient: QueryClient}>()({
  component: RootLayout
});

function RootLayout() {
  return (
    <Outlet />
  );
}