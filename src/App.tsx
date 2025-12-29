
// src/App.tsx

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { SignupDashboard } from './pages/SignupDashboard';

// Create a client with optimized defaults for production
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // Prevent aggressive refetching on window focus in production
      refetchOnWindowFocus: import.meta.env.PROD,
      
      // Keep data fresh for 5 minutes
      staleTime: 5 * 60 * 1000,
      
      // Cache for 10 minutes
      gcTime: 10 * 60 * 1000,
      
      // Retry logic with exponential backoff
      retry: 2,
      retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
      
      // Keep previous data visible while fetching new data (smooth transitions)
      placeholderData: <T,>(previousData: T | undefined) => previousData,
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <SignupDashboard />
      
      {/* DevTools only in development */}
      {import.meta.env.DEV && (
        <ReactQueryDevtools initialIsOpen={false} />
      )}
    </QueryClientProvider>
  );
}

export default App;