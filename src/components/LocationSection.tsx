import { motion } from 'framer-motion';
import { MapPin, MessageCircle, Navigation, Phone, PhoneCall } from 'lucide-react';
import {
  DEFAULT_WA_MSG,
  EASE_ATHLETIC,
  MAPS_DIRECTIONS_URL,
  MAPS_EMBED_URL,
  PHONE_DISPLAY,
  PHONE_TEL,
  WHATSAPP_BASE,
} from '../data/gymData';

export function LocationSection() {
  return (
    <section
      id="location"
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
            VISIT THE GYM
          </span>
          <h2 className="font-display text-display-lg-mobile md:text-display-lg text-pure-white uppercase tracking-tight text-balance">
            FIND YOUR FITNESS DESTINATION.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-stretch">
          <motion.div
            initial={{ opacity: 1, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: EASE_ATHLETIC }}
            className="lg:col-span-5 p-gutter-lg rounded-lg bg-charcoal border border-subtle-border flex flex-col justify-between gap-gutter-lg"
          >
            <div className="flex flex-col gap-gutter-lg">
              <div>
                <span className="font-label text-label-sm text-primary uppercase tracking-widest">
                  Business Name
                </span>
                <h3 className="font-headline text-headline-md text-pure-white uppercase mt-1">
                  FITNESS 1ST GYM
                </h3>
              </div>

              <div className="flex items-start gap-3">
                <span className="mt-1 text-primary shrink-0">
                  <MapPin className="w-5 h-5" aria-hidden="true" />
                </span>
                <div className="flex flex-col gap-1">
                  <span className="font-label text-label-sm text-muted-gray uppercase">
                    Address
                  </span>
                  <p className="font-body text-body-md text-pure-white">
                    Shop No. 1, Yashodeep Heights, Sector 29C, Amrut Dham, Gothivali Village,
                    Sector 30, Airoli, Navi Mumbai, Maharashtra 400701.
                  </p>
                  <span className="font-label text-label-sm text-primary mt-1">
                    Plus Code: 4XRW+MF, Navi Mumbai, Maharashtra
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="mt-1 text-primary shrink-0">
                  <Phone className="w-5 h-5" aria-hidden="true" />
                </span>
                <div className="flex flex-col gap-1">
                  <span className="font-label text-label-sm text-muted-gray uppercase">Phone</span>
                  <a
                    href={PHONE_TEL}
                    className="font-display text-title-lg text-pure-white hover:text-primary transition-colors tabular-nums"
                  >
                    {PHONE_DISPLAY}
                  </a>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3 pt-4 border-t border-subtle-border">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={PHONE_TEL}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded bg-surface-elevated border border-subtle-border text-pure-white font-label text-label-lg uppercase tracking-wider hover:border-primary hover:text-primary transition-colors whitespace-nowrap"
                >
                  <PhoneCall className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                  <span>Call Now</span>
                </a>
                <a
                  href={`${WHATSAPP_BASE}?text=${DEFAULT_WA_MSG}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded bg-primary text-on-primary font-label text-label-lg uppercase tracking-wider hover:bg-electric-lime-hover transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
              </div>
              <a
                href={MAPS_DIRECTIONS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded bg-transparent border border-pure-white/30 text-pure-white font-label text-label-lg uppercase tracking-wider hover:border-primary hover:text-primary transition-colors whitespace-nowrap"
              >
                <Navigation className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                <span>Get Directions</span>
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 1, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.1, ease: EASE_ATHLETIC }}
            className="lg:col-span-7 rounded-lg overflow-hidden border border-subtle-border bg-charcoal min-h-[380px]"
          >
            <iframe
              title="FITNESS 1ST GYM Airoli Navi Mumbai Location Map"
              src={MAPS_EMBED_URL}
              className="w-full h-full min-h-[380px] border-0 grayscale contrast-125"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
