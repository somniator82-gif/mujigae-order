import React, { useEffect } from 'react';
import { X } from 'lucide-react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  maxHeightClass?: string;
}

export const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  children,
  maxHeightClass = 'max-h-[85vh]',
}) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/60 backdrop-blur-xs transition-opacity animate-in fade-in duration-200">
      <div
        className="fixed inset-0"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        className={`relative w-full max-w-md bg-[#F7F1E7] rounded-t-3xl sm:rounded-3xl shadow-2xl overflow-hidden flex flex-col ${maxHeightClass} z-10 transition-transform animate-in slide-in-from-bottom duration-300 border border-[#8A5A3B]/20`}
      >
        {/* Header */}
        <div className="px-5 py-4 border-b border-[#8A5A3B]/15 flex items-center justify-between bg-[#F7F1E7] sticky top-0 z-10">
          <h2 className="text-base font-bold text-[#292929] tracking-tight truncate pr-4 font-japanese">
            {title || '무지개 MUJIGAE'}
          </h2>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-[#292929]/70 hover:text-[#292929] hover:bg-[#8A5A3B]/10 active:scale-95 transition-all min-w-[40px] min-h-[40px] flex items-center justify-center"
            aria-label="닫기"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-5 smooth-scroll text-[#292929]">
          {children}
        </div>
      </div>
    </div>
  );
};
