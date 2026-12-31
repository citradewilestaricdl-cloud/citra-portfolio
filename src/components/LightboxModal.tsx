import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, ZoomIn, ZoomOut } from 'lucide-react';
import type { LightboxItem } from '../data/portfolio';

interface LightboxModalProps {
  items: LightboxItem[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export function LightboxModal({ items, activeIndex, onClose, onNavigate }: LightboxModalProps) {
  const [zoomed, setZoomed] = useState(false);

  const isOpen = activeIndex !== null && items[activeIndex] !== undefined;
  const current = isOpen ? items[activeIndex] : null;
  const hasMultiple = items.length > 1;

  useEffect(() => {
    setZoomed(false);
  }, [activeIndex]);

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (hasMultiple && e.key === 'ArrowRight') {
        onNavigate((activeIndex + 1) % items.length);
      }
      if (hasMultiple && e.key === 'ArrowLeft') {
        onNavigate((activeIndex - 1 + items.length) % items.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, activeIndex, hasMultiple, items.length, onClose, onNavigate]);

  return (
    <AnimatePresence>
      {isOpen && current && activeIndex !== null && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#2f1b22]/85 p-4 sm:p-8 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 8 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[92vh] w-full max-w-[980px] flex-col overflow-hidden rounded-[22px] border border-[#e8d3d4]/30 bg-[#fffcf8] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-4 border-b border-[#e8d3d4] bg-[#fffcf8] px-5 py-3.5 sm:px-6">
              <div className="min-w-0">
                <p className="truncate font-semibold text-[#51192d] text-[15px] sm:text-[16px]">
                  {current.title}
                </p>
                {current.subtitle && (
                  <p className="truncate text-[12px] sm:text-[13px] text-[#665058]">
                    {current.subtitle}
                  </p>
                )}
              </div>
              <div className="flex items-center gap-2 shrink-0">
                {hasMultiple && (
                  <span className="hidden sm:inline-block rounded-full bg-[#f2dfe3] px-2.5 py-1 text-[11px] font-semibold text-[#782340]">
                    {activeIndex + 1} / {items.length}
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => setZoomed((z) => !z)}
                  aria-label={zoomed ? 'Zoom out' : 'Zoom in'}
                  className="flex size-9 items-center justify-center rounded-full bg-[#f2dfe3] text-[#782340] transition-colors hover:bg-[#e5cbd1]"
                >
                  {zoomed ? <ZoomOut className="size-4" /> : <ZoomIn className="size-4" />}
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close viewer"
                  className="flex size-9 items-center justify-center rounded-full bg-[#782340] text-white transition-colors hover:bg-[#51192d]"
                >
                  <X className="size-4" />
                </button>
              </div>
            </div>

            {/* Image viewport */}
            <div
              className={`relative flex min-h-[280px] flex-1 items-center justify-center bg-[#f3e3e6]/60 p-4 sm:p-6 ${
                zoomed ? 'overflow-auto cursor-zoom-out' : 'overflow-hidden cursor-zoom-in'
              }`}
              onClick={() => setZoomed((z) => !z)}
            >
              <img
                src={current.src}
                alt={current.title}
                className={`rounded-[8px] transition-transform duration-300 ease-out ${
                  zoomed
                    ? 'max-w-none w-[150%] sm:w-[135%] shadow-lg'
                    : 'max-h-[70vh] w-auto max-w-full object-contain shadow-md'
                }`}
              />
            </div>

            {/* Prev / Next Controls */}
            {hasMultiple && (
              <>
                <button
                  type="button"
                  aria-label="Previous image"
                  onClick={() => onNavigate((activeIndex - 1 + items.length) % items.length)}
                  className="absolute left-3 top-1/2 -translate-y-1/2 flex size-10 items-center justify-center rounded-full bg-[#431426]/80 text-[#fff3e9] backdrop-blur-sm transition-transform hover:scale-105 hover:bg-[#431426]"
                >
                  <ChevronLeft className="size-5" />
                </button>
                <button
                  type="button"
                  aria-label="Next image"
                  onClick={() => onNavigate((activeIndex + 1) % items.length)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 flex size-10 items-center justify-center rounded-full bg-[#431426]/80 text-[#fff3e9] backdrop-blur-sm transition-transform hover:scale-105 hover:bg-[#431426]"
                >
                  <ChevronRight className="size-5" />
                </button>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
