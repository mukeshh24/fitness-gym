import { motion } from 'framer-motion';
import { EASE_ATHLETIC } from '../data/gymData';
import { AnimatedCounter } from './AnimatedCounter';

export function StatsSection() {
  return (
    <section id="stats" className="bg-charcoal border-y border-subtle-border py-section-sm">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
          <motion.div
            initial={{ opacity: 1, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: EASE_ATHLETIC }}
            className="p-gutter-lg rounded-lg bg-deep-black border border-subtle-border flex flex-col gap-2"
          >
            <span className="font-label text-label-sm text-primary uppercase tracking-widest">
              Google Rating
            </span>
            <div className="font-display text-display-lg-mobile md:text-display-lg text-pure-white">
              <AnimatedCounter target={4.9} decimals={1} suffix="/5" />
            </div>
            <p className="font-body text-body-sm text-muted-gray">
              Verified rating from local members
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 1, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08, ease: EASE_ATHLETIC }}
            className="p-gutter-lg rounded-lg bg-deep-black border border-subtle-border flex flex-col gap-2"
          >
            <span className="font-label text-label-sm text-primary uppercase tracking-widest">
              Google Reviews
            </span>
            <div className="font-display text-display-lg-mobile md:text-display-lg text-pure-white">
              <AnimatedCounter target={97} decimals={0} />
            </div>
            <p className="font-body text-body-sm text-muted-gray">
              Trusted by Airoli &amp; Rabale residents
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 1, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.16, ease: EASE_ATHLETIC }}
            className="p-gutter-lg rounded-lg bg-deep-black border border-subtle-border flex flex-col gap-2"
          >
            <span className="font-label text-label-sm text-primary uppercase tracking-widest">
              Coaching
            </span>
            <div className="font-headline text-headline-lg-mobile md:text-headline-md text-pure-white uppercase">
              Professional Trainers
            </div>
            <p className="font-body text-body-sm text-muted-gray">
              Knowledgeable guidance on form &amp; goals
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 1, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.24, ease: EASE_ATHLETIC }}
            className="p-gutter-lg rounded-lg bg-deep-black border border-subtle-border flex flex-col gap-2"
          >
            <span className="font-label text-label-sm text-primary uppercase tracking-widest">
              Training Floor
            </span>
            <div className="font-headline text-headline-lg-mobile md:text-headline-md text-pure-white uppercase">
              Modern Equipment
            </div>
            <p className="font-body text-body-sm text-muted-gray">
              Updated machines for every workout style
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
