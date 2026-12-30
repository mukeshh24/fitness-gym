import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { ABOUT_IMAGE_URL, EASE_ATHLETIC } from '../data/gymData';
import { GymImage } from './GymImage';

export function AboutSection() {
  return (
    <section id="about" className="py-section-sm md:py-section-lg bg-deep-black">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <motion.div
            initial={{ opacity: 1, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: EASE_ATHLETIC }}
            className="lg:col-span-6 flex flex-col gap-gutter-lg"
          >
            <span className="font-label text-label-sm text-primary uppercase tracking-widest">
              ABOUT FITNESS 1ST GYM
            </span>

            <h2 className="font-display text-display-lg-mobile md:text-display-lg text-pure-white uppercase tracking-tight text-balance">
              MORE THAN A GYM. IT&apos;S A LIFESTYLE.
            </h2>

            <p className="font-body text-body-lg text-muted-gray max-w-prose text-pretty">
              At FITNESS 1ST GYM, we believe fitness is more than just lifting weights. It&apos;s
              about building discipline, confidence, and a stronger version of yourself. Experience
              a motivating workout environment with modern equipment and professional guidance.
            </p>

            <div className="flex flex-wrap items-center gap-gutter-md pt-2">
              <div className="flex items-center gap-3 px-4 py-3 rounded-lg bg-charcoal border border-subtle-border">
                <Star className="w-5 h-5 text-primary fill-primary/20 shrink-0" aria-hidden="true" />
                <div className="flex flex-col">
                  <span className="font-display text-title-md text-pure-white tabular-nums">
                    4.9 / 5 Google Rating
                  </span>
                  <span className="font-body text-body-sm text-muted-gray tabular-nums">
                    Based on 97 Google Reviews
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 1, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: EASE_ATHLETIC }}
            className="lg:col-span-6 relative"
          >
            <div className="rounded-lg overflow-hidden border border-subtle-border bg-charcoal">
              <GymImage
                src={ABOUT_IMAGE_URL}
                alt="Spacious workout floor inside FITNESS 1ST GYM Airoli"
                fallbackTitle="Spacious Training Floor"
                loading="lazy"
                className="w-full h-80 md:h-[440px] object-cover"
              />
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 px-2">
              <span className="font-label text-label-sm text-muted-gray uppercase tracking-widest">
                SECTOR 29C • AIROLI
              </span>
              <span className="font-label text-label-sm text-primary uppercase tracking-widest">
                STRENGTH • HYGIENE • DISCIPLINE
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
