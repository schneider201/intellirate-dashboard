// src/components/dashboard/CountryChart.tsx

import { memo, useMemo } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import { Card } from '../ui/Card';
import { EmptyState } from '../ui/EmptyState';
import type { SignupByCountry } from '../../types/dashboard';

interface CountryChartProps {
  data: SignupByCountry[];
}

/**
 * Color palette for country bars
 */
const COLORS = [
  '#3b82f6',
  '#10b981',
  '#f59e0b',
  '#ef4444',
  '#8b5cf6',
  '#ec4899',
  '#06b6d4',
  '#84cc16',
];

/**
 * Transforms API data for Recharts consumption
 * Filters out null countries and converts counts to numbers
 * Sorts by count descending and limits to top 10
 */
function transformChartData(data: SignupByCountry[]) {
  return data
    .filter((item) => item.country !== null)
    .map((item) => ({
      country: item.country!,
      count: parseInt(item.count, 10),
    }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 10);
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
    payload: { country: string; count: number };
  }>;
}) {
  if (active && payload && payload.length > 0) {
    const data = payload[0].payload;
    return (
      <div className="bg-white p-3 border border-gray-200 rounded-lg shadow-lg">
        <p className="text-sm font-medium text-gray-900">{data.country}</p>
        <p className="text-sm text-blue-600 font-semibold">
          Signups: {data.count}
        </p>
      </div>
    );
  }
  return null;
});

/**
 * CountryChart component displays geographic distribution of signups
 * Uses Recharts for responsive bar chart visualization
 * Shows top 10 countries by signup count
 */
export const CountryChart = memo(function CountryChart({
  data,
}: CountryChartProps) {
  const chartData = useMemo(() => transformChartData(data), [data]);

  if (chartData.length === 0) {
    return (
      <Card title="Signups by Country">
        <EmptyState
          title="No country data"
          message="No country information available for the selected period"
        />
      </Card>
    );
  }

  return (
    <Card
      title="Signups by Country"
      subtitle="Top 10 countries by signup count"
    >
      <ResponsiveContainer width="100%" height={300}>
        <BarChart
          data={chartData}
          layout="vertical"
          margin={{ top: 5, right: 20, left: 60, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis type="number" stroke="#6b7280" style={{ fontSize: '12px' }} />
          <YAxis
            type="category"
            dataKey="country"
            stroke="#6b7280"
            style={{ fontSize: '12px' }}
            width={50}
          />
          <Tooltip content={<CustomTooltip />} />
          <Bar dataKey="count" radius={[0, 4, 4, 0]}>
            {chartData.map((_, index) => (
              <Cell
                key={`cell-${index}`}
                fill={COLORS[index % COLORS.length]}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </Card>
  );
});

