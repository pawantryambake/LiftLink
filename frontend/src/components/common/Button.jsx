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
  const baseClasses = 'inline-flex items-center justify-center font-sans font-semibold tracking-tight transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#FF6B35] disabled:opacity-50 disabled:cursor-not-allowed select-none border rounded-[8px] active:scale-[0.98]';
  
  const variantClasses = {
    primary: 'bg-[#FF6B35] border-[#FF6B35] text-white hover:bg-[#E85C27] shadow-sm hover:shadow',
    faint: 'bg-[#FFF4EF] border-[#FF6B35]/30 text-[#FF6B35] hover:bg-[#FFE8DE] shadow-xs',
    dark: 'bg-lift-dark border-lift-dark text-white hover:bg-black hover:border-black shadow-sm hover:shadow',
    outline: 'border-[#E5E5E5] bg-transparent text-lift-dark hover:bg-gray-50',
    ghost: 'border-transparent bg-transparent text-lift-dark hover:bg-gray-100',
    danger: 'border-red-600 bg-transparent text-red-600 hover:bg-red-50',
  };

  const sizeClasses = {
    sm: 'px-3 py-1.5 text-xs',
    md: 'px-4.5 py-2 text-sm',
    lg: 'px-6 py-2.5 text-base',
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
      <span className="pt-0.5 flex items-center justify-center gap-1.5">{children}</span>
      {!isLoading && icon && iconPosition === 'right' && <span className="ml-2 flex items-center">{icon}</span>}
    </button>
  );
};

export default Button;
