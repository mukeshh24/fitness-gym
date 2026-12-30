import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, MessageCircle, Phone, X } from 'lucide-react';
import {
  DEFAULT_WA_MSG,
  EASE_ATHLETIC,
  NAV_LINKS,
  PHONE_DISPLAY,
  PHONE_TEL,
  WHATSAPP_BASE,
} from '../data/gymData';

interface NavbarProps {
  scrolled: boolean;
}

export function Navbar({ scrolled }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        scrolled
          ? 'bg-deep-black/95 backdrop-blur-sm border-b border-subtle-border'
          : 'bg-deep-black/85 backdrop-blur-sm border-b border-subtle-border/40'
      }`}
    >
      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg h-20 flex items-center justify-between gap-gutter-md">
        <a href="#top" className="flex items-center gap-3 group shrink-0 whitespace-nowrap">
          <div className="w-9 h-9 rounded bg-primary text-on-primary flex items-center justify-center font-display font-bold text-title-md">
            F1
          </div>
          <div className="flex flex-col">
            <span className="font-display text-title-md text-pure-white uppercase tracking-wider leading-none">
              FITNESS 1ST GYM
            </span>
            <span className="font-label text-label-sm text-primary uppercase tracking-widest mt-1 leading-none">
              AIROLI • NAVI MUMBAI
            </span>
          </div>
        </a>

        <nav className="hidden lg:flex items-center gap-gutter-xl" aria-label="Primary navigation">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 font-label text-label-lg text-muted-gray hover:text-pure-white uppercase tracking-wider transition-colors group whitespace-nowrap shrink-0"
            >
              <span>{item.label}</span>
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-gutter-md shrink-0">
          <a
            href={PHONE_TEL}
            className="inline-flex items-center gap-2 font-label text-label-lg text-pure-white hover:text-primary transition-colors whitespace-nowrap shrink-0"
          >
            <Phone className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
            <span className="tabular-nums">{PHONE_DISPLAY}</span>
          </a>
          <a
            href={`${WHATSAPP_BASE}?text=${DEFAULT_WA_MSG}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded bg-primary text-on-primary font-label text-label-lg uppercase tracking-wider hover:bg-electric-lime-hover transition-transform duration-state-change hover:-translate-y-0.5 whitespace-nowrap shrink-0"
          >
            <span>Join Now</span>
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
          className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded bg-surface border border-subtle-border text-pure-white hover:border-primary transition-colors cursor-pointer shrink-0"
        >
          {mobileOpen ? (
            <X className="w-5 h-5" aria-hidden="true" />
          ) : (
            <Menu className="w-5 h-5" aria-hidden="true" />
          )}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: EASE_ATHLETIC }}
            className="lg:hidden bg-charcoal border-b border-subtle-border px-gutter-md py-gutter-lg"
          >
            <div className="flex flex-col gap-gutter-md">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-2 font-headline text-title-lg text-pure-white hover:text-primary uppercase border-b border-subtle-border/60 transition-colors"
                >
                  {item.label}
                </a>
              ))}
              <a
                href={`${WHATSAPP_BASE}?text=${DEFAULT_WA_MSG}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded bg-primary text-on-primary font-label text-label-lg uppercase tracking-wider hover:bg-electric-lime-hover transition-colors"
              >
                <MessageCircle className="w-5 h-5" aria-hidden="true" />
                <span>Enquire on WhatsApp</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
