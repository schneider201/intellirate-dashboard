// src/components/dashboard/DashboardFilters.tsx

import { memo } from 'react';
import type { RangeType } from '../../types/dashboard';

interface DashboardFiltersProps {
  range: RangeType;
  onRangeChange: (range: RangeType) => void;
  fromDate: string;
  toDate: string;
  onFromDateChange: (date: string) => void;
  onToDateChange: (date: string) => void;
  onApplyCustomFilter?: () => void;
  hasUnappliedChanges?: boolean;
}

const RANGE_OPTIONS: { value: RangeType; label: string }[] = [
  { value: 'day', label: 'Day' },
  { value: 'week', label: 'Week' },
  { value: 'month', label: 'Month' },
  { value: 'custom', label: 'Custom' },
];

export const DashboardFilters = memo(function DashboardFilters({
  range,
  onRangeChange,
  fromDate,
  toDate,
  onFromDateChange,
  onToDateChange,
  onApplyCustomFilter,
  hasUnappliedChanges = false,
}: DashboardFiltersProps) {
  const today = new Date().toISOString().split('T')[0];
  const showApplyButton = range === 'custom' && hasUnappliedChanges && onApplyCustomFilter;

  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-6 lg:p-8">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-gray-900 flex items-center">
          <svg className="mr-2 h-5 w-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
          </svg>
          Filters
        </h2>
        {showApplyButton && (
          <button
            type="button"
            onClick={onApplyCustomFilter}
            className="inline-flex items-center px-5 py-2.5 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all duration-200 shadow-sm hover:shadow-md"
          >
            <svg className="mr-2 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
            Apply Filter
          </button>
        )}
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Range Selector */}
        <div>
          <label htmlFor="range-select" className="block text-sm font-semibold text-gray-700 mb-2.5">
            Time Range
          </label>
          <select
            id="range-select"
            value={range}
            onChange={(e) => {
              onRangeChange(e.target.value as RangeType);
            }}
            className="w-full px-4 py-3 border border-gray-200 rounded-lg shadow-sm bg-white text-gray-900 font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 hover:border-gray-300"
          >
            {RANGE_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        {/* From Date */}
        <div>
          <label htmlFor="from-date" className="block text-sm font-semibold text-gray-700 mb-2.5">
            From Date
          </label>
          <input
            type="date"
            id="from-date"
            value={fromDate}
            onChange={(e) => {
              onFromDateChange(e.target.value);
            }}
            max={toDate || today}
            className="w-full px-4 py-3 border border-gray-200 rounded-lg shadow-sm bg-white text-gray-900 font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 hover:border-gray-300"
          />
        </div>

        {/* To Date */}
        <div>
          <label htmlFor="to-date" className="block text-sm font-semibold text-gray-700 mb-2.5">
            To Date
          </label>
          <input
            type="date"
            id="to-date"
            value={toDate}
            onChange={(e) => {
              onToDateChange(e.target.value);
            }}
            min={fromDate}
            max={today}
            className="w-full px-4 py-3 border border-gray-200 rounded-lg shadow-sm bg-white text-gray-900 font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 hover:border-gray-300"
          />
        </div>
      </div>
      
      {showApplyButton && (
        <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-sm text-blue-800 flex items-center">
            <svg className="mr-2 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Date range changed. Click "Apply Filter" to update the dashboard.
          </p>
        </div>
      )}
    </div>
  );
});