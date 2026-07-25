import React from 'react';
import { ToastMessage } from '../types';
import { CheckCircle2, Sparkles, Gift, Award, Info } from 'lucide-react';

interface ToastProps {
  toasts: ToastMessage[];
  onDismiss: (id: string) => void;
}

export const ToastContainer: React.FC<ToastProps> = ({ toasts, onDismiss }) => {
  if (toasts.length === 0) return null;

  return (
    <div className="fixed top-4 right-4 z-50 flex flex-col gap-2 max-w-xs w-full pointer-events-none">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          onClick={() => onDismiss(toast.id)}
          className="pointer-events-auto bg-white/95 border-2 border-pink-200 rounded-2xl p-3 shadow-xl flex items-center gap-3 cursor-pointer transform hover:scale-102 transition-all animate-bounce-cute"
        >
          <div className="w-8 h-8 rounded-xl bg-pink-100 text-pink-600 flex items-center justify-center text-lg shrink-0">
            {toast.icon || '✨'}
          </div>
          <p className="text-xs font-bold text-gray-800 flex-1 leading-snug">
            {toast.message}
          </p>
        </div>
      ))}
    </div>
  );
};
