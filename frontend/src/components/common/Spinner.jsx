import React from 'react';

export const Spinner = ({
  size = 'md',
  color = 'primary',
  className = '',
}) => {
  const sizeClasses = {
    sm: 'h-4 w-4 border-2',
    md: 'h-8 w-8 border-3',
    lg: 'h-12 w-12 border-4',
  };

  const colorClasses = {
    primary: 'border-gym-primary/20 border-t-gym-primary',
    secondary: 'border-gym-secondary/20 border-t-gym-secondary',
    white: 'border-white/20 border-t-white',
    dark: 'border-gym-dark/20 border-t-gym-dark',
  };

  return (
    <div
      className={`animate-spin rounded-full ${sizeClasses[size]} ${colorClasses[color]} ${className}`}
      role="status"
    >
      <span className="sr-only">Loading...</span>
    </div>
  );
};

export default Spinner;
