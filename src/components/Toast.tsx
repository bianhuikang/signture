import { useEffect, useState } from 'react';

export type ToastType = 'info' | 'success' | 'warning' | 'error';

export interface ToastMessage {
  id: string;
  type: ToastType;
  title: string;
  message: string;
}

interface ToastProps {
  toast: ToastMessage;
  onRemove: (id: string) => void;
}

const toastIcons: Record<ToastType, string> = {
  info: 'ℹ️',
  success: '✅',
  warning: '⚠️',
  error: '❌',
};

const toastBorderColors: Record<ToastType, string> = {
  info: 'border-l-blue-500',
  success: 'border-l-emerald-500',
  warning: 'border-l-amber-500',
  error: 'border-l-red-500',
};

export function Toast({ toast, onRemove }: ToastProps) {
  const [isHiding, setIsHiding] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsHiding(true);
      setTimeout(() => onRemove(toast.id), 300);
    }, 3000);

    return () => clearTimeout(timer);
  }, [toast.id, onRemove]);

  return (
    <div
      className={`fixed top-5 right-5 bg-white px-6 py-4 rounded-xl shadow-xl flex items-center gap-3 z-50 min-w-[300px] max-w-[400px] border-l-4 ${toastBorderColors[toast.type]} ${
        isHiding ? 'animate-slide-out' : 'animate-slide-in'
      }`}
    >
      <span className="text-2xl flex-shrink-0">{toastIcons[toast.type]}</span>
      <div className="flex-1 min-w-0">
        <div className="font-semibold text-sm text-slate-800 mb-1">{toast.title}</div>
        <div className="text-sm text-slate-500 break-words">{toast.message}</div>
      </div>
      <button
        onClick={() => {
          setIsHiding(true);
          setTimeout(() => onRemove(toast.id), 300);
        }}
        className="text-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 w-6 h-6 flex items-center justify-center rounded transition-all"
      >
        ×
      </button>
    </div>
  );
}
