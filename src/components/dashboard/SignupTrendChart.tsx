// src/components/dashboard/SignupTrendChart.tsx

import { memo, useMemo } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { Card } from '../ui/Card';
import { EmptyState } from '../ui/EmptyState';
import type { SignupByDay } from '../../types/dashboard';

interface SignupTrendChartProps {
  data: SignupByDay[];
}

/**
 * Transforms API data for Recharts consumption
 * Converts date strings to formatted dates and counts to numbers
 */
function transformChartData(data: SignupByDay[]) {
  return data.map((item) => ({
    date: new Date(item.date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    }),
    fullDate: new Date(item.date).toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    }),
    count: parseInt(item.count, 10),
  }));
}

/**
 * Custom tooltip for the chart
 */
const CustomTooltip = memo(function CustomTooltip({
  active,
  payload,
}: {
  active?: boolean;
  payload?: Array<{
    value: number;
    payload: { fullDate: string; count: number };
  }>;
}) {
  if (active && payload && payload.length > 0) {
    const data = payload[0].payload;
    return (
      <div className="bg-white p-3 border border-gray-200 rounded-lg shadow-lg">
        <p className="text-sm font-medium text-gray-900">{data.fullDate}</p>
        <p className="text-sm text-blue-600 font-semibold">
          Signups: {data.count}
        </p>
      </div>
    );
  }
  return null;
});

/**
 * SignupTrendChart component displays signup trends over time
 * Uses Recharts for responsive line chart visualization
 */
export const SignupTrendChart = memo(function SignupTrendChart({
  data,
}: SignupTrendChartProps) {
  const chartData = useMemo(() => transformChartData(data), [data]);

  if (chartData.length === 0) {
    return (
      <Card title="Signup Trend">
        <EmptyState
          title="No signup data"
          message="No signups recorded for the selected period"
        />
      </Card>
    );
  }

  return (
    <Card title="Signup Trend" subtitle="Daily signup count over time">
      <ResponsiveContainer width="100%" height={300}>
        <LineChart
          data={chartData}
          margin={{ top: 5, right: 20, left: 0, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis
            dataKey="date"
            stroke="#6b7280"
            style={{ fontSize: '12px' }}
          />
          <YAxis stroke="#6b7280" style={{ fontSize: '12px' }} />
          <Tooltip content={<CustomTooltip />} />
          <Line
            type="monotone"
            dataKey="count"
            stroke="#3b82f6"
            strokeWidth={2}
            dot={{ fill: '#3b82f6', r: 4 }}
            activeDot={{ r: 6 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </Card>
  );
});

