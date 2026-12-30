import { motion } from 'framer-motion';
import { Maximize2 } from 'lucide-react';
import { EASE_ATHLETIC, GALLERY_ITEMS } from '../data/gymData';
import { GymImage } from './GymImage';

interface GallerySectionProps {
  onSelectIndex: (index: number) => void;
}

export function GallerySection({ onSelectIndex }: GallerySectionProps) {
  return (
    <section
      id="gallery"
      className="py-section-sm md:py-section-lg bg-deep-black border-t border-subtle-border"
    >
      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg">
        <motion.div
          initial={{ opacity: 1, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: EASE_ATHLETIC }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-12"
        >
          <div className="flex flex-col gap-3">
            <span className="font-label text-label-sm text-primary uppercase tracking-widest">
              GYM GALLERY
            </span>
            <h2 className="font-display text-display-lg-mobile md:text-display-lg text-pure-white uppercase tracking-tight text-balance">
              THE SPACE. THE ENERGY. THE RESULTS.
            </h2>
          </div>
          <p className="font-body text-body-md text-muted-gray max-w-sm">
            Explore our training zones, strength equipment, cardio floor, and functional turf.
            Click any photo to expand.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md auto-rows-[240px]">
          {GALLERY_ITEMS.map((item, idx) => (
            <motion.button
              key={item.title}
              type="button"
              onClick={() => onSelectIndex(idx)}
              initial={{ opacity: 1, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: idx * 0.06, ease: EASE_ATHLETIC }}
              className={`group relative overflow-hidden rounded-lg border border-subtle-border bg-charcoal text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer ${item.span}`}
            >
              <GymImage
                src={item.src}
                alt={`${item.title} — ${item.category} at FITNESS 1ST GYM`}
                fallbackTitle={item.title}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-deep-black/90 via-deep-black/20 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-2">
                <div className="flex flex-col gap-1">
                  <span className="font-label text-label-sm text-primary uppercase tracking-wider">
                    {item.category}
                  </span>
                  <span className="font-headline text-title-md text-pure-white uppercase">
                    {item.title}
                  </span>
                </div>
                <span className="w-9 h-9 rounded-full bg-deep-black/80 border border-subtle-border flex items-center justify-center text-pure-white group-hover:border-primary group-hover:text-primary transition-colors shrink-0">
                  <Maximize2 className="w-4 h-4" aria-hidden="true" />
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
