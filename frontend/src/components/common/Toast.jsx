import React, { useEffect } from 'react';
import { AlertCircle, CheckCircle, Info, X } from 'lucide-react';

export const Toast = ({
  isOpen,
  message,
  description,
  type = 'info',
  onClose,
  duration = 3500,
}) => {
  useEffect(() => {
    if (isOpen && onClose && duration > 0) {
      const timer = setTimeout(onClose, duration);
      return () => clearTimeout(timer);
    }
  }, [isOpen, duration, onClose]);

  if (!isOpen) return null;

  const iconMap = {
    success: <CheckCircle className="h-5 w-5 text-emerald-400" />,
    warning: <AlertCircle className="h-5 w-5 text-amber-400" />,
    error: <AlertCircle className="h-5 w-5 text-red-400" />,
    info: <Info className="h-5 w-5 text-cyan-400" />,
  };

  return (
    <div 
      className="fixed bottom-5 right-5 z-50 flex max-w-sm w-full transform flex-row items-start justify-between border border-[#E5E5E5] bg-lift-dark text-white p-4 rounded-[12px] shadow-2xl transition-all duration-200 animate-in fade-in slide-in-from-bottom-5"
      role="alert"
    >
      <div className="flex flex-row gap-3">
        <div className="flex-shrink-0 mt-0.5">{iconMap[type]}</div>
        <div className="flex flex-col text-left font-sans">
          <p className="text-sm font-bold tracking-wider uppercase">{message}</p>
          {description && <p className="mt-1 text-xs text-gray-300 font-light leading-relaxed">{description}</p>}
        </div>
      </div>
      <button
        onClick={onClose}
        className="flex-shrink-0 rounded-none ml-4 p-0.5 text-gray-400 hover:text-white transition-colors"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
};

export default Toast;
