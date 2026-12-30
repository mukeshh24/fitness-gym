import { motion } from 'framer-motion';
import { Car, Dumbbell, Flame, Maximize2, Sparkles, UserCheck } from 'lucide-react';
import { EASE_ATHLETIC, FACILITIES, type FacilityIconName } from '../data/gymData';

function FacilityIcon({ name }: { name: FacilityIconName }) {
  const iconClass = 'w-6 h-6';
  switch (name) {
    case 'dumbbell':
      return <Dumbbell className={iconClass} aria-hidden="true" />;
    case 'user-check':
      return <UserCheck className={iconClass} aria-hidden="true" />;
    case 'maximize-2':
      return <Maximize2 className={iconClass} aria-hidden="true" />;
    case 'flame':
      return <Flame className={iconClass} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className={iconClass} aria-hidden="true" />;
    case 'car':
      return <Car className={iconClass} aria-hidden="true" />;
  }
}

export function FacilitiesSection() {
  return (
    <section
      id="facilities"
      className="py-section-sm md:py-section-lg bg-charcoal border-t border-subtle-border"
    >
      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg">
        <motion.div
          initial={{ opacity: 1, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: EASE_ATHLETIC }}
          className="max-w-2xl mb-12 flex flex-col gap-3"
        >
          <span className="font-label text-label-sm text-primary uppercase tracking-widest">
            FACILITIES &amp; FEATURES
          </span>
          <h2 className="font-display text-display-lg-mobile md:text-display-lg text-pure-white uppercase tracking-tight text-balance">
            BUILT FOR REAL PROGRESS.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
          {FACILITIES.map((item, idx) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 1, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: idx * 0.06, ease: EASE_ATHLETIC }}
              whileHover={{ y: -4 }}
              className="h-full flex flex-col justify-between gap-gutter-md p-gutter-lg rounded-lg bg-deep-black border border-subtle-border hover:border-primary/70 transition-colors duration-state-change"
            >
              <div className="flex flex-col gap-gutter-md">
                <header className="flex items-center justify-between gap-4">
                  <div className="w-12 h-12 rounded bg-surface-elevated border border-subtle-border flex items-center justify-center text-primary shrink-0">
                    <FacilityIcon name={item.icon} />
                  </div>
                  <span className="font-label text-label-sm text-primary uppercase tracking-wider text-right">
                    {item.tag}
                  </span>
                </header>
                <div className="flex flex-col gap-2">
                  <h3 className="font-headline text-title-lg text-pure-white uppercase">
                    {item.title}
                  </h3>
                  <p className="font-body text-body-md text-muted-gray">{item.description}</p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
