import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const ToastBanner: React.FC = () => {
  const { toast, dismissToast } = useStore();

  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          key={toast.id}
          initial={{ opacity: 0, y: 20, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.96 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-5 right-5 z-50 flex items-center gap-3 rounded-2xl bg-[#1E1410] text-[#FAF6F0] px-4 py-3.5 shadow-2xl border border-[#FAF6F0]/15 max-w-sm"
          role="status"
          aria-live="polite"
        >
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#B87D4B] text-[#FAF6F0]">
            <Check className="h-3.5 w-3.5" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold truncate">{toast.message}</p>
            {toast.subtext && <p className="text-xs text-[#D6C8B8] truncate">{toast.subtext}</p>}
          </div>
          <button
            type="button"
            onClick={dismissToast}
            aria-label="Dismiss notification"
            className="text-[#D6C8B8] hover:text-[#FAF6F0] p-1"
          >
            <X className="h-4 w-4" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
