import { motion, AnimatePresence } from 'framer-motion';
import { Check } from 'lucide-react';

interface ToastProps {
  message: string | null;
}

export function Toast({ message }: ToastProps) {
  return (
    <AnimatePresence>
      {message && (
        <motion.div
          role="status"
          aria-live="polite"
          initial={{ opacity: 0, y: 18, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.96 }}
          transition={{ type: 'spring', stiffness: 400, damping: 28 }}
          className="fixed bottom-6 left-1/2 z-[120] flex -translate-x-1/2 items-center gap-2 rounded-full bg-[#431426] px-5 py-2.5 text-[13px] font-semibold text-[#fff3e9] shadow-[0_12px_30px_rgba(67,20,38,0.35)] border border-[#6a3447]"
        >
          <span className="flex size-5 items-center justify-center rounded-full bg-[#78344e]">
            <Check className="size-3 text-white" />
          </span>
          {message}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
