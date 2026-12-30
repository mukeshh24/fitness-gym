import { motion } from 'framer-motion';
import { ExternalLink, Star } from 'lucide-react';
import { EASE_ATHLETIC, MAPS_DIRECTIONS_URL, REVIEWS } from '../data/gymData';

function FiveStars() {
  return (
    <div className="flex items-center gap-1 text-primary" aria-label="5 out of 5 stars">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star key={star} className="w-4 h-4 fill-primary/25" aria-hidden="true" />
      ))}
    </div>
  );
}

export function ReviewsSection() {
  return (
    <section
      id="reviews"
      className="py-section-sm md:py-section-lg bg-charcoal border-t border-subtle-border"
    >
      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg">
        <motion.div
          initial={{ opacity: 1, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: EASE_ATHLETIC }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg mb-12"
        >
          <div className="flex flex-col gap-3">
            <span className="font-label text-label-sm text-primary uppercase tracking-widest">
              GOOGLE REVIEWS
            </span>
            <h2 className="font-display text-display-lg-mobile md:text-display-lg text-pure-white uppercase tracking-tight text-balance">
              TRUSTED BY AIROLI.
            </h2>
          </div>

          <div className="flex items-center gap-4 px-5 py-4 rounded-lg bg-deep-black border border-subtle-border shrink-0">
            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <span className="font-display text-headline-md text-pure-white tabular-nums">
                  4.9/5
                </span>
                <FiveStars />
              </div>
              <span className="font-body text-body-sm text-muted-gray tabular-nums">
                Total Reviews: 97 on Google
              </span>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch mb-10">
          {REVIEWS.map((review, idx) => (
            <motion.article
              key={review.label}
              initial={{ opacity: 1, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: idx * 0.08, ease: EASE_ATHLETIC }}
              whileHover={{ y: -3 }}
              className="h-full flex flex-col justify-between gap-gutter-md p-gutter-lg rounded-lg bg-deep-black border border-subtle-border hover:border-primary/60 transition-colors"
            >
              <div className="flex flex-col gap-gutter-md">
                <FiveStars />
                <p className="font-body text-body-md text-pure-white leading-relaxed">
                  &ldquo;{review.quote}&rdquo;
                </p>
              </div>
              <footer className="pt-4 border-t border-subtle-border flex items-center justify-between gap-2">
                <span className="font-label text-label-sm text-muted-gray uppercase">
                  {review.label}
                </span>
                <span className="font-label text-label-sm text-primary uppercase">Google</span>
              </footer>
            </motion.article>
          ))}
        </div>

        <div className="flex justify-center">
          <a
            href={MAPS_DIRECTIONS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded bg-transparent border border-pure-white/40 text-pure-white font-label text-label-lg uppercase tracking-wider hover:border-primary hover:text-primary transition-colors whitespace-nowrap"
          >
            <span>VIEW GOOGLE REVIEWS</span>
            <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
