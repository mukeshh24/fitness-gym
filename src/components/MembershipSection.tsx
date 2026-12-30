import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { EASE_ATHLETIC, MEMBERSHIPS, WHATSAPP_BASE } from '../data/gymData';

export function MembershipSection() {
  return (
    <section
      id="membership"
      className="py-section-sm md:py-section-lg bg-deep-black border-t border-subtle-border"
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
            MEMBERSHIP &amp; PROGRAMS
          </span>
          <h2 className="font-display text-display-lg-mobile md:text-display-lg text-pure-white uppercase tracking-tight text-balance">
            INVEST IN YOUR STRONGER SELF.
          </h2>
          <p className="font-body text-body-lg text-muted-gray">
            Take the first step towards a healthier, stronger, and more confident you.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          {MEMBERSHIPS.map((plan, idx) => (
            <motion.article
              key={plan.title}
              initial={{ opacity: 1, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: idx * 0.08, ease: EASE_ATHLETIC }}
              whileHover={{ y: -4 }}
              className={`h-full flex flex-col justify-between gap-gutter-lg p-gutter-lg rounded-lg border transition-colors duration-state-change ${
                plan.featured
                  ? 'bg-surface-elevated border-primary'
                  : 'bg-charcoal border-subtle-border hover:border-primary/70'
              }`}
            >
              <div className="flex flex-col gap-gutter-md">
                <header className="flex flex-col gap-2">
                  <span className="font-label text-label-sm text-primary uppercase tracking-widest">
                    {plan.tag}
                  </span>
                  <h3 className="font-headline text-headline-md text-pure-white uppercase">
                    {plan.title}
                  </h3>
                </header>
                <p className="font-body text-body-md text-muted-gray">{plan.description}</p>
              </div>

              <footer className="pt-gutter-md border-t border-subtle-border flex flex-col gap-gutter-md">
                <div className="flex items-center justify-between">
                  <span className="font-label text-label-lg text-primary uppercase tracking-wider">
                    CONTACT FOR PRICING
                  </span>
                </div>
                <a
                  href={`${WHATSAPP_BASE}?text=${encodeURIComponent(plan.waText)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded bg-primary text-on-primary font-label text-label-lg uppercase tracking-wider hover:bg-electric-lime-hover transition-colors duration-state-change whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Enquire on WhatsApp</span>
                </a>
              </footer>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
