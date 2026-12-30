import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { EASE_ATHLETIC, type GalleryItem } from '../data/gymData';
import { GymImage } from './GymImage';

interface LightboxModalProps {
  items: GalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export function LightboxModal({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
}: LightboxModalProps) {
  const item = activeIndex !== null ? items[activeIndex] : null;

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        onChangeIndex((activeIndex + 1) % items.length);
      } else if (e.key === 'ArrowLeft') {
        onChangeIndex((activeIndex - 1 + items.length) % items.length);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex, items.length, onChangeIndex, onClose]);

  return (
    <AnimatePresence>
      {item && activeIndex !== null && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={item.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-deep-black/92 backdrop-blur-sm flex items-center justify-center p-gutter-md"
        >
          <motion.div
            key={item.title}
            initial={{ scale: 0.94, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.94, opacity: 0 }}
            transition={{ duration: 0.25, ease: EASE_ATHLETIC }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full rounded-lg overflow-hidden bg-charcoal border border-subtle-border"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close lightbox"
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-deep-black/90 border border-subtle-border text-pure-white hover:border-primary hover:text-primary flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => onChangeIndex((activeIndex - 1 + items.length) % items.length)}
              aria-label="Previous photo"
              className="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-deep-black/85 border border-subtle-border text-pure-white hover:border-primary hover:text-primary flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
              aria-label="Next photo"
              className="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-deep-black/85 border border-subtle-border text-pure-white hover:border-primary hover:text-primary flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </button>

            <GymImage
              src={item.src}
              alt={`${item.title} — ${item.category} at FITNESS 1ST GYM`}
              fallbackTitle={item.title}
              className="w-full max-h-[75vh] min-h-[300px] object-contain bg-deep-black"
            />

            <div className="p-gutter-md flex items-center justify-between gap-4 border-t border-subtle-border">
              <div>
                <span className="font-label text-label-sm text-primary uppercase tracking-wider block">
                  {item.category}
                </span>
                <h3 className="font-headline text-title-lg text-pure-white uppercase">
                  {item.title}
                </h3>
              </div>
              <span className="font-label text-label-sm text-muted-gray tabular-nums shrink-0">
                {activeIndex + 1} / {items.length}
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
