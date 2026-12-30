/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { motion, MotionConfig } from 'framer-motion';
import { MessageCircle, Phone } from 'lucide-react';
import {
  DEFAULT_WA_MSG,
  EASE_ATHLETIC,
  GALLERY_ITEMS,
  PHONE_TEL,
  WHATSAPP_BASE,
} from './data/gymData';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { StatsSection } from './components/StatsSection';
import { AboutSection } from './components/AboutSection';
import { FacilitiesSection } from './components/FacilitiesSection';
import { GallerySection } from './components/GallerySection';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';
import { MembershipSection } from './components/MembershipSection';
import { ReviewsSection } from './components/ReviewsSection';
import { LocationSection } from './components/LocationSection';
import { FooterSection } from './components/FooterSection';
import { LightboxModal } from './components/LightboxModal';

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="w-full flex flex-col bg-deep-black text-pure-white min-h-screen">
        <Navbar scrolled={scrolled} />
        <main className="flex-1">
          <HeroSection />
          <StatsSection />
          <AboutSection />
          <FacilitiesSection />
          <GallerySection onSelectIndex={setLightboxIndex} />
          <WhyChooseUsSection />
          <MembershipSection />
          <ReviewsSection />
          <LocationSection />
        </main>
        <FooterSection />

        {/* Floating WhatsApp CTA (Desktop/Tablet) */}
        <motion.a
          href={`${WHATSAPP_BASE}?text=${DEFAULT_WA_MSG}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp with FITNESS 1ST GYM"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.4, ease: EASE_ATHLETIC }}
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.96 }}
          className="hidden md:inline-flex fixed bottom-6 right-6 z-40 items-center gap-2.5 px-5 py-3.5 rounded-full bg-primary text-on-primary font-label text-label-lg uppercase tracking-wider shadow-lg whitespace-nowrap"
        >
          <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
          <span>WhatsApp</span>
        </motion.a>

        {/* Mobile Sticky Bottom Action Bar */}
        <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-charcoal/95 backdrop-blur-sm border-t border-subtle-border px-gutter-md py-3 grid grid-cols-2 gap-3">
          <a
            href={PHONE_TEL}
            className="inline-flex items-center justify-center gap-2 py-3 rounded bg-surface-elevated border border-subtle-border text-pure-white font-label text-label-lg uppercase tracking-wider hover:border-primary transition-colors whitespace-nowrap"
          >
            <Phone className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
            <span>CALL</span>
          </a>
          <a
            href={`${WHATSAPP_BASE}?text=${DEFAULT_WA_MSG}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 py-3 rounded bg-primary text-on-primary font-label text-label-lg uppercase tracking-wider hover:bg-electric-lime-hover transition-colors whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>WHATSAPP</span>
          </a>
        </div>

        <LightboxModal
          items={GALLERY_ITEMS}
          activeIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onChangeIndex={setLightboxIndex}
        />
      </div>
    </MotionConfig>
  );
}
