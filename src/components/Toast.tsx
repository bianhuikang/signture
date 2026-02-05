import React from 'react';
import type { Toast as ToastType } from '@/types';

interface ToastProps {
  toast: ToastType;
  onClose: (id: string) => void;
}

const toastIcons: Record<ToastType['type'], string> = {
  info: 'ℹ️',
  success: '✅',
  warning: '⚠️',
  error: '❌',
};

const toastTitles: Record<ToastType['type'], string> = {
  info: '提示',
  success: '成功',
  warning: '警告',
  error: '错误',
};

const toastBorderColors: Record<ToastType['type'], string> = {
  info: 'border-l-blue-500',
  success: 'border-l-emerald-500',
  warning: 'border-l-amber-500',
  error: 'border-l-red-500',
};

export const Toast: React.FC<ToastProps> = ({ toast, onClose }) => {
  return (
    <div
      className={`
        fixed top-5 right-5 z-[200]
        flex items-center gap-3
        bg-white rounded-xl
        shadow-[0_10px_40px_rgba(0,0,0,0.2)]
        p-4 min-w-[300px] max-w-[400px]
        border-l-4 ${toastBorderColors[toast.type]}
        animate-slide-in
      `}
    >
      <span className="text-2xl flex-shrink-0">{toastIcons[toast.type]}</span>
      <div className="flex-1">
        <div className="font-semibold text-sm text-slate-900 mb-1">
          {toast.title || toastTitles[toast.type]}
        </div>
        <div className="text-[13px] text-slate-500">{toast.message}</div>
      </div>
      <button
        onClick={() => onClose(toast.id)}
        className="
          text-slate-400 hover:text-slate-600
          w-6 h-6 flex items-center justify-center
          rounded transition-colors
          hover:bg-slate-100
          text-xl leading-none
        "
      >
        ×
      </button>
    </div>
  );
};

interface ToastContainerProps {
  toasts: ToastType[];
  onClose: (id: string) => void;
}

export const ToastContainer: React.FC<ToastContainerProps> = ({ toasts, onClose }) => {
  return (
    <>
      {toasts.map((toast) => (
        <Toast key={toast.id} toast={toast} onClose={onClose} />
      ))}
    </>
  );
};

export default ToastContainer;
