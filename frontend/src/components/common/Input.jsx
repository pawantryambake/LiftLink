import React, { forwardRef } from 'react';

export const Input = forwardRef(
  ({ label, error, icon, className = '', id, ...props }, ref) => {
    const inputId = id || `input-${Math.random().toString(36).substring(2, 9)}`;

    return (
      <div className="w-full text-left font-sans">
        {label && (
          <label 
            htmlFor={inputId} 
            className="mb-1.5 block text-[11px] font-bold uppercase tracking-widest text-lift-dark"
          >
            {label}
          </label>
        )}
        <div className="relative">
          {icon && (
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-lift-dark/40">
              {icon}
            </div>
          )}
          <input
            id={inputId}
            ref={ref}
            className={`w-full rounded-[12px] border bg-white py-3 pr-4 text-sm text-lift-dark placeholder-gray-400 transition-all duration-200 focus:outline-none focus:border-lift-dark focus:ring-1 focus:ring-lift-dark ${
              icon ? 'pl-11' : 'pl-4'
            } ${
              error
                ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
                : 'border-[#DADADA] focus:ring-lift-dark/10'
            } ${className}`}
            {...props}
          />
        </div>
        {error && (
          <p className="mt-1 text-xs text-red-600 font-semibold uppercase tracking-wider" id={`${inputId}-error`}>
            {error}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';

export default Input;
