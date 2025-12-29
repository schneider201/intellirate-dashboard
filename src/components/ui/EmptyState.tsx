// src/components/ui/EmptyState.tsx

import { memo, type ReactNode } from 'react';

interface EmptyStateProps {
  title?: string;
  message?: string;
  icon?: ReactNode;
  action?: ReactNode;
}

/**
 * Reusable EmptyState component for empty/error states
 * Provides consistent messaging when no data is available
 */
export const EmptyState = memo(function EmptyState({
  title = 'No data available',
  message,
  icon,
  action,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-4">
      {icon && <div className="mb-4 text-gray-400">{icon}</div>}
      <h3 className="text-lg font-medium text-gray-900 mb-2">{title}</h3>
      {message && <p className="text-sm text-gray-500 text-center max-w-sm">{message}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
});

