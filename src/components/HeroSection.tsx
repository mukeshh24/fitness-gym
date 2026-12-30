import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown, MapPin } from 'lucide-react';
import {
  DEFAULT_WA_MSG,
  EASE_ATHLETIC,
  HERO_IMAGE_URL,
  WHATSAPP_BASE,
} from '../data/gymData';
import { GymImage } from './GymImage';

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative min-h-[680px] lg:min-h-[760px] flex items-center pt-24 pb-20 overflow-hidden bg-deep-black"
    >
      {/* Background image with slow cinematic zoom */}
      <motion.div
        initial={{ scale: 1.12, opacity: 0.5 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.6, ease: EASE_ATHLETIC }}
        className="absolute inset-0 z-0"
      >
        <GymImage
          src={HERO_IMAGE_URL}
          alt="FITNESS 1ST GYM modern training floor in Airoli, Navi Mumbai"
          fallbackTitle="FITNESS 1ST GYM"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-deep-black via-deep-black/80 to-deep-black/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-deep-black via-transparent to-deep-black/70" />
      </motion.div>

      {/* Subtle floating Google Rating badge */}
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        className="hidden lg:flex items-center gap-3 absolute right-12 top-36 z-10 px-4 py-2.5 rounded-full bg-charcoal/90 border border-subtle-border"
      >
        <span className="font-label text-label-sm text-pure-white uppercase tracking-wider tabular-nums">
          4.9 ★ Google Rated (97 Reviews)
        </span>
      </motion.div>

      <div className="relative z-10 max-w-7xl mx-auto px-gutter-md md:px-gutter-lg w-full">
        <div className="max-w-3xl flex flex-col gap-gutter-lg">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE_ATHLETIC }}
            className="flex flex-wrap items-center gap-3"
          >
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded bg-surface-elevated border border-subtle-border font-label text-label-sm text-primary uppercase tracking-widest">
              <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>AIROLI, NAVI MUMBAI</span>
            </span>
            <span className="font-label text-label-sm text-muted-gray uppercase tracking-widest">
              FITNESS 1ST GYM
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.12, ease: EASE_ATHLETIC }}
            className="font-display text-display-xl-mobile sm:text-display-lg md:text-display-xl text-pure-white uppercase tracking-tight text-balance"
          >
            BUILD YOUR <span className="text-primary">STRONGEST</span> VERSION.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.24, ease: EASE_ATHLETIC }}
            className="font-body text-body-lg text-muted-gray max-w-prose text-pretty"
          >
            Your fitness journey starts here. Train smarter, push harder, and become stronger with
            FITNESS 1ST GYM.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.36, ease: EASE_ATHLETIC }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-gutter-md pt-2"
          >
            <a
              href={`${WHATSAPP_BASE}?text=${DEFAULT_WA_MSG}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded bg-primary text-on-primary font-label text-label-lg uppercase tracking-wider hover:bg-electric-lime-hover transition-transform duration-state-change hover:-translate-y-0.5 whitespace-nowrap"
            >
              <span>START YOUR FITNESS JOURNEY</span>
              <ArrowRight className="w-5 h-5 shrink-0" aria-hidden="true" />
            </a>

            <a
              href="#facilities"
              className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded bg-transparent border border-pure-white/40 text-pure-white font-label text-label-lg uppercase tracking-wider hover:border-primary hover:text-primary transition-colors duration-state-change whitespace-nowrap"
            >
              <span>EXPLORE OUR GYM</span>
            </a>
          </motion.div>
        </div>
      </div>

      {/* Animated Scroll Indicator */}
      <motion.a
        href="#stats"
        aria-label="Scroll to gym statistics"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        className="hidden sm:flex flex-col items-center gap-2 absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-muted-gray hover:text-primary transition-colors"
      >
        <span className="font-label text-label-sm uppercase tracking-widest">Scroll</span>
        <ChevronDown className="w-5 h-5 text-primary" aria-hidden="true" />
      </motion.a>
    </section>
  );
}
