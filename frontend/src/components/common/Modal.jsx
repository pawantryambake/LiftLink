import React, { useEffect } from 'react';
import { X } from 'lucide-react';

export const Modal = ({
  isOpen,
  onClose,
  title,
  children,
  size = 'md',
}) => {
  // Prevent page scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // Handle escape key close
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleEscape);
    }
    return () => {
      window.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const sizeClasses = {
    sm: 'max-w-md',
    md: 'max-w-lg',
    lg: 'max-w-2xl',
    xl: 'max-w-4xl',
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-lift-dark/45 backdrop-blur-sm transition-opacity duration-200"
        onClick={onClose}
      />

      {/* Modal Container */}
      <div
        className={`relative w-full transform rounded-[12px] border border-[#E5E5E5] bg-white p-6 shadow-2xl transition-all duration-200 ease-out animate-in zoom-in-95 ${sizeClasses[size]}`}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E5E5E5] pb-4 mb-4.5">
          <h3 className="text-2xl font-heading tracking-wider text-lift-dark">
            {title || 'Dialog'}
          </h3>
          <button
            onClick={onClose}
            className="rounded-[8px] border border-[#E5E5E5] p-1.5 text-lift-dark/60 hover:text-lift-dark hover:bg-gray-50 transition-all"
          >
            <X className="h-4.5 w-4.5" />
          </button>
        </div>

        {/* Body Content */}
        <div className="max-h-[65vh] overflow-y-auto pr-1 text-lift-dark font-sans text-sm">
          {children}
        </div>
      </div>
    </div>
  );
};

export default Modal;
