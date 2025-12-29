// src/components/ui/Card.tsx

import { memo, type ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  title?: string;
  subtitle?: string;
  noPadding?: boolean;
}

/**
 * Reusable Card component for consistent UI
 * Provides consistent styling and structure for dashboard cards
 */
export const Card = memo(function Card({
  children,
  className = '',
  title,
  subtitle,
  noPadding = false,
}: CardProps) {
  return (
    <div className={`bg-white rounded-xl shadow-lg border border-gray-100 ${className}`}>
      {(title || subtitle) && (
        <div className="px-6 lg:px-8 py-5 border-b border-gray-100">
          {title && (
            <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
          )}
          {subtitle && (
            <p className="mt-1.5 text-sm text-gray-600 font-medium">{subtitle}</p>
          )}
        </div>
      )}
      <div className={noPadding ? '' : title || subtitle ? 'p-6 lg:p-8' : 'p-6 lg:p-8'}>
        {children}
      </div>
    </div>
  );
});

