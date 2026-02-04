import { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { Toast, ToastMessage, ToastType } from '@/components/Toast';
interface ToastContextType {
 showToast: (message: string, type?: ToastType, title?: string) => void;
}
const ToastContext = createContext<ToastContextType | undefined>(undefined);
export function ToastProvider({ children }: {
 children: ReactNode;
}) {
 const [toasts, setToasts] = useState<ToastMessage[]>([]);
 const showToast = useCallback((message: string, type: ToastType = 'info', title?: string) => {
 const defaultTitles: Record<ToastType, string> = {
 info: '提示',
 success: '成功',
 warning: '警告',
 error: '错误',
 };
 const newToast: ToastMessage = {
 id: `toast-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
 type,
 title: title || defaultTitles[type],
 message,
 };
 setToasts((prev) => [...prev, newToast]);
 }, []);
 const removeToast = useCallback((id: string) => {
 setToasts((prev) => prev.filter((toast) => toast.id !== id));
 }, []);
 return (<ToastContext.Provider value={{ showToast }}>
 {children}
 {toasts.map((toast) => (<Toast key={toast.id} toast={toast} onRemove={removeToast}/>))}
 </ToastContext.Provider>);
}
export function useToast() {
 const context = useContext(ToastContext);
 if (!context) {
 throw new Error('useToast must be used within a ToastProvider');
 }
 return context;
}
