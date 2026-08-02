import React from 'react';
import Spinner from './Spinner';

export const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  icon,
  iconPosition = 'left',
  className = '',
  disabled,
  ...props
}) => {
  const baseClasses = 'inline-flex items-center justify-center font-heading tracking-wider uppercase transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-lift-dark disabled:opacity-50 disabled:cursor-not-allowed select-none border rounded-[12px]';
  
  const variantClasses = {
    primary: 'bg-lift-accent border-lift-accent/10 text-lift-dark hover:bg-lift-accent-hover shadow-sm hover:shadow active:scale-[0.98]',
    dark: 'bg-lift-dark border-lift-dark text-white hover:bg-black hover:border-black shadow-sm hover:shadow active:scale-[0.98]',
    outline: 'border-[#DADADA] bg-transparent text-lift-dark hover:bg-gray-50 active:scale-[0.98]',
    ghost: 'border-transparent bg-transparent text-lift-dark hover:bg-gray-100',
    danger: 'border-red-600 bg-transparent text-red-600 hover:bg-red-50',
  };

  const sizeClasses = {
    sm: 'px-4 py-1.5 text-sm tracking-wide',
    md: 'px-6 py-2.5 text-base tracking-wider',
    lg: 'px-8 py-3.5 text-lg tracking-widest',
  };

  return (
    <button
      className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
      disabled={disabled || isLoading}
      aria-busy={isLoading}
      {...props}
    >
      {isLoading && (
        <Spinner
          size="sm"
          color={variant === 'primary' ? 'dark' : 'primary'}
          className="mr-2.5"
        />
      )}
      {!isLoading && icon && iconPosition === 'left' && <span className="mr-2 flex items-center">{icon}</span>}
      <span className="pt-0.5">{children}</span>
      {!isLoading && icon && iconPosition === 'right' && <span className="ml-2 flex items-center">{icon}</span>}
    </button>
  );
};

export default Button;
