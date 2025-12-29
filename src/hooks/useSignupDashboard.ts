// src/hooks/useSignupDashboard.ts

import { useQuery } from '@tanstack/react-query';
import { fetchDashboardData } from '../utils/api';
import type { DashboardQueryParams, DashboardResponse } from '../types/dashboard';

/**
 * React Query hook for fetching signup dashboard data
 * 
 * Features:
 * - Automatic caching and refetching
 * - Optimistic updates
 * - Error handling
 * - Loading states
 * - Placeholder data for smooth pagination
 */
export function useSignupDashboard(params: DashboardQueryParams) {
  return useQuery<DashboardResponse, Error>({
    queryKey: ['signupDashboard', params],
    queryFn: () => fetchDashboardData(params),
    // placeholderData is configured globally in App.tsx
    // This ensures smooth pagination and filter changes without full reloads
  });
}

