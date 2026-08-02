import React from 'react';
import { Dumbbell } from 'lucide-react';
import Button from './Button';

export const EmptyState = ({
  title = 'No Records Found',
  description = 'There is currently nothing to show here. Create a new entry or adjust your query.',
  icon = <Dumbbell className="h-10 w-10 text-lift-dark/30" />,
  actionLabel,
  onActionClick,
  className = '',
}) => {
  return (
    <div className={`flex flex-col items-center justify-center text-center p-12 border-2 border-dashed border-lift-dark/20 bg-white rounded-none ${className}`}>
      {icon && (
        <div className="mb-4 flex items-center justify-center p-4 bg-gray-50 border border-lift-dark/10">
          {icon}
        </div>
      )}
      <h3 className="text-3xl font-heading tracking-wider text-lift-dark mb-2">
        {title}
      </h3>
      <p className="max-w-md text-sm text-gray-500 font-sans mb-6">
        {description}
      </p>
      {actionLabel && onActionClick && (
        <Button variant="primary" onClick={onActionClick}>
          {actionLabel}
        </Button>
      )}
    </div>
  );
};

export default EmptyState;
