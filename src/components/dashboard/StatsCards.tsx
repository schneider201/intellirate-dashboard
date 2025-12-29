// src/components/dashboard/StatsCards.tsx

import { memo } from 'react';
import type React from 'react';
import { Card } from '../ui/Card';
import type { DashboardTotals } from '../../types/dashboard';

interface StatsCardsProps {
  totals: DashboardTotals;
}

/**
 * Formats large numbers with commas
 */
function formatNumber(num: number): string {
  return new Intl.NumberFormat('en-US').format(num);
}

const StatCard = memo(function StatCard({
  title,
  value,
  description,
  trend,
  icon,
  gradient,
}: {
  title: string;
  value: string;
  description?: string;
  trend?: string;
  icon?: React.ReactNode;
  gradient?: string;
}) {
  return (
    <Card className={`hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 ${gradient || 'bg-white'}`}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center justify-between mb-3">
            <p className="text-sm font-semibold text-gray-600 uppercase tracking-wide">{title}</p>
            {icon && <div className="text-blue-600">{icon}</div>}
          </div>
          <p className="text-4xl font-bold text-gray-900 mb-2">{value}</p>
          {description && (
            <p className="text-sm text-gray-500 font-medium">{description}</p>
          )}
          {trend && (
            <p className="mt-2 text-sm text-green-600 font-semibold flex items-center">
              <svg className="mr-1 h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5.293 9.707a1 1 0 010-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 01-1.414 1.414L11 7.414V15a1 1 0 11-2 0V7.414L6.707 9.707a1 1 0 01-1.414 0z" clipRule="evenodd" />
              </svg>
              {trend}
            </p>
          )}
        </div>
      </div>
    </Card>
  );
});

/**
 * StatsCards component displays KPI metrics in a grid
 * Shows total users, verified users, unverified users, and range signups
 */
export const StatsCards = memo(function StatsCards({ totals }: StatsCardsProps) {
  const verificationRate =
    totals.totalUsers > 0
      ? ((totals.verifiedUsers / totals.totalUsers) * 100).toFixed(1)
      : '0';

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <StatCard
        title="Total Users"
        value={formatNumber(totals.totalUsers)}
        description="All registered users"
        icon={
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
          </svg>
        }
      />
      <StatCard
        title="Verified Users"
        value={formatNumber(totals.verifiedUsers)}
        description={`${verificationRate}% verification rate`}
        icon={
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        }
      />
      <StatCard
        title="Unverified Users"
        value={formatNumber(totals.unverifiedUsers)}
        description="Pending verification"
        icon={
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        }
      />
      <StatCard
        title="Range Signups"
        value={formatNumber(totals.rangeSignups)}
        description="Signups in selected period"
        icon={
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
          </svg>
        }
      />
    </div>
  );
});

