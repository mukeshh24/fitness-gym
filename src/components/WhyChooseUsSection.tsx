import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { EASE_ATHLETIC, WHY_CHOOSE_IMAGE_URL, WHY_CHOOSE_POINTS } from '../data/gymData';
import { GymImage } from './GymImage';

export function WhyChooseUsSection() {
  return (
    <section className="py-section-sm md:py-section-lg bg-charcoal border-t border-subtle-border">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <motion.div
            initial={{ opacity: 1, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: EASE_ATHLETIC }}
            className="lg:col-span-6 order-2 lg:order-1"
          >
            <div className="rounded-lg overflow-hidden border border-subtle-border bg-deep-black">
              <GymImage
                src={WHY_CHOOSE_IMAGE_URL}
                alt="Personal trainer guiding a member at FITNESS 1ST GYM"
                fallbackTitle="Professional Coaching"
                loading="lazy"
                className="w-full h-80 md:h-[460px] object-cover"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 1, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: EASE_ATHLETIC }}
            className="lg:col-span-6 order-1 lg:order-2 flex flex-col gap-gutter-lg"
          >
            <span className="font-label text-label-sm text-primary uppercase tracking-widest">
              WHY CHOOSE US
            </span>
            <h2 className="font-display text-display-lg-mobile md:text-display-lg text-pure-white uppercase tracking-tight text-balance">
              YOUR GOALS. OUR COMMITMENT.
            </h2>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              {WHY_CHOOSE_POINTS.map((point, idx) => (
                <motion.li
                  key={point}
                  initial={{ opacity: 1, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.05, ease: EASE_ATHLETIC }}
                  className="flex items-start gap-3 p-4 rounded-lg bg-deep-black border border-subtle-border"
                >
                  <span className="mt-0.5 text-primary shrink-0">
                    <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <span className="font-body text-body-md text-pure-white">{point}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
