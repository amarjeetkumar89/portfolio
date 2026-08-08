import React, { useEffect } from 'react';
import { ToastMessage } from '../types';
import { CheckCircle2, Info, X } from 'lucide-react';

interface ToastProps {
  toast: ToastMessage | null;
  onClose: () => void;
}

export const Toast: React.FC<ToastProps> = ({ toast, onClose }) => {
  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => {
        onClose();
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [toast, onClose]);

  if (!toast) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-in slide-in-from-bottom-5 duration-300 max-w-sm">
      <div className="glass-card p-4 rounded-2xl border border-[#00d2ff]/40 shadow-[0_10px_30px_rgba(0,0,0,0.5)] flex items-start gap-3 bg-[#131315]/90 backdrop-blur-xl">
        <div className="text-[#00d2ff] mt-0.5 shrink-0">
          {toast.type === 'success' ? <CheckCircle2 size={20} /> : <Info size={20} />}
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="font-sora text-sm font-bold text-[#e5e1e4]">{toast.title}</h4>
          <p className="font-inter text-xs text-[#bbc9cf] mt-0.5 leading-relaxed">{toast.message}</p>
        </div>
        <button
          onClick={onClose}
          className="text-[#bbc9cf] hover:text-[#e5e1e4] p-1 transition-colors"
        >
          <X size={16} />
        </button>
      </div>
    </div>
  );
};
