// src/pages/SignupDashboard.tsx

import { useState, useCallback } from 'react';
import { useSignupDashboard } from '../hooks/useSignupDashboard';
import { DashboardFilters } from '../components/dashboard/DashboardFilters';
import { StatsCards } from '../components/dashboard/StatsCards';
import { SignupTrendChart } from '../components/dashboard/SignupTrendChart';
import { CountryChart } from '../components/dashboard/CountryChart';
import { RecentSignupsTable } from '../components/dashboard/RecentSignupsTable';
import type { RangeType } from '../types/dashboard';

// Helper to get default date range based on range type
function getDefaultDateRange(range: RangeType): { from: string; to: string } {
  const to = new Date();
  const from = new Date();

  switch (range) {
    case 'day':
      // Last 24 hours
      from.setDate(from.getDate() - 1);
      break;
    case 'week':
      // Last 7 days
      from.setDate(from.getDate() - 7);
      break;
    case 'month':
      // Last 30 days
      from.setDate(from.getDate() - 30);
      break;
    case 'custom':
      // For custom, use existing dates or default to last 7 days
      // This case is handled by the state, so we default to week
      from.setDate(from.getDate() - 7);
      break;
  }

  return {
    from: from.toISOString().split('T')[0],
    to: to.toISOString().split('T')[0],
  };
}

export function SignupDashboard() {
  // Query parameters state
  const [range, setRange] = useState<RangeType>('week');
  const [customDates, setCustomDates] = useState(() => getDefaultDateRange('week'));
  // Applied dates are what we actually query with (for custom range, only applied when button clicked)
  const [appliedDates, setAppliedDates] = useState(() => getDefaultDateRange('week'));
  const [page, setPage] = useState(1);
  const limit = 10;

  // Determine which dates to use for the query
  // For custom range, use appliedDates; for others, use customDates (which auto-updates)
  const queryDates = range === 'custom' ? appliedDates : customDates;

  // Fetch dashboard data with React Query
  const { data, isLoading, isFetching, isError, error, refetch } = useSignupDashboard({
    range,
    from: queryDates.from,
    to: queryDates.to,
    page,
    limit,
  });

  // Handler: Range change resets to page 1 and updates date range
  const handleRangeChange = useCallback((newRange: RangeType) => {
    setRange(newRange);
    const newDates = getDefaultDateRange(newRange);
    setCustomDates(newDates);
    setAppliedDates(newDates); // Auto-apply for non-custom ranges
    setPage(1);
  }, []);

  // Handler: From date change - switch to custom range but don't apply yet
  const handleFromDateChange = useCallback((date: string) => {
    setCustomDates((prev) => ({ ...prev, from: date }));
    setRange('custom');
    // Don't update appliedDates - wait for Apply button
  }, []);

  // Handler: To date change - switch to custom range but don't apply yet
  const handleToDateChange = useCallback((date: string) => {
    setCustomDates((prev) => ({ ...prev, to: date }));
    setRange('custom');
    // Don't update appliedDates - wait for Apply button
  }, []);

  // Handler: Apply custom date filter
  const handleApplyCustomFilter = useCallback(() => {
    setAppliedDates(customDates);
    setPage(1);
  }, [customDates]);

  // Check if custom dates have been changed but not applied
  const hasUnappliedChanges = 
    range === 'custom' &&
    (customDates.from !== appliedDates.from || customDates.to !== appliedDates.to);

  // Handler: Page change
  const handlePageChange = useCallback((newPage: number) => {
    setPage(newPage);
  }, []);

  // Initial loading state (only show on first load, not on refetch)
  if (isLoading && !data) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-3">
              Intellirate Dashboard
            </h1>
            <p className="text-gray-600 text-lg">Track and analyze user signups</p>
          </div>
          <div className="flex items-center justify-center min-h-[60vh]">
            <div className="text-center">
              <div className="inline-block animate-spin rounded-full h-16 w-16 border-4 border-blue-200 border-t-blue-600"></div>
              <p className="mt-6 text-gray-600 text-lg font-medium">Loading dashboard data...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Error state
  if (isError) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-3">
              Intellirate Dashboard
            </h1>
          </div>
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-xl shadow-lg border border-red-100 p-8">
              <div className="flex items-start">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-full bg-red-100">
                    <svg className="h-6 w-6 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                  </div>
                </div>
                <div className="ml-4 flex-1">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    Error Loading Dashboard
                  </h3>
                  <p className="text-sm text-gray-600 mb-6">
                    {error?.message || 'An unexpected error occurred'}
                  </p>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      refetch();
                    }}
                    className="inline-flex items-center px-5 py-2.5 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all duration-200 shadow-sm hover:shadow-md"
                  >
                    <svg className="mr-2 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                    Retry
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Success state with data
  if (!data) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50 relative">
      {/* Subtle loading overlay when refetching */}
      {isFetching && (
        <div className="absolute top-0 left-0 right-0 h-1 bg-blue-200 z-50">
          <div className="h-full bg-blue-600 animate-pulse" style={{ width: '30%' }}></div>
        </div>
      )}
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        {/* Header */}
        <header className="text-center mb-10">
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-3">
            Intellirate Dashboard
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Track and analyze user signups from{' '}
            <span className="font-semibold text-gray-900">
              {new Date(data.meta.from).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric',
              })}
            </span>{' '}
            to{' '}
            <span className="font-semibold text-gray-900">
              {new Date(data.meta.to).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric',
              })}
            </span>
          </p>
        </header>

        {/* Filters */}
        <div className="mb-8">
          <DashboardFilters
            range={range}
            onRangeChange={handleRangeChange}
            fromDate={customDates.from}
            toDate={customDates.to}
            onFromDateChange={handleFromDateChange}
            onToDateChange={handleToDateChange}
            onApplyCustomFilter={handleApplyCustomFilter}
            hasUnappliedChanges={hasUnappliedChanges}
          />
        </div>

        {/* KPI Cards */}
        <div className="mb-8">
          <StatsCards totals={data.totals} />
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <SignupTrendChart data={data.charts.signupsByDay} />
          <CountryChart data={data.charts.signupsByCountry} />
        </div>

        {/* Recent Signups Table */}
        <RecentSignupsTable
          data={data.recentSignups}
          onPageChange={handlePageChange}
        />
      </div>
    </div>
  );
}