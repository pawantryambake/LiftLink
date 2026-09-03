import React from 'react';

export const Badge = ({
  children,
  variant = 'neutral',
  className = '',
}) => {
  const baseClasses = 'inline-flex items-center rounded-[6px] px-2.5 py-0.5 text-[10px] font-bold tracking-widest uppercase border select-none font-sans';

  const variantClasses = {
    success: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    warning: 'bg-amber-50 text-amber-700 border-amber-200',
    error: 'bg-red-50 text-red-700 border-red-200',
    info: 'bg-cyan-50 text-cyan-700 border-cyan-200',
    neutral: 'bg-white text-[#242428] border-[#E5E5E5]',
    accent: 'bg-[#FFF4EF] text-[#FF6B35] border border-[#FF6B35]/30 font-extrabold',
    outline: 'bg-transparent text-[#242428] border-[#E5E5E5]',
  };

  return (
    <span className={`${baseClasses} ${variantClasses[variant]} ${className}`}>
      {children}
    </span>
  );
};

export default Badge;
