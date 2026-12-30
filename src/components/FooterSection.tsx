import { ArrowUp, Instagram, Phone } from 'lucide-react';
import { NAV_LINKS, PHONE_DISPLAY, PHONE_TEL } from '../data/gymData';

export function FooterSection() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-charcoal border-t border-subtle-border pt-14 pb-24 md:pb-12">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-xl pb-12 border-b border-subtle-border">
          <div className="md:col-span-5 flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded bg-primary text-on-primary flex items-center justify-center font-display font-bold text-title-md shrink-0">
                F1
              </div>
              <span className="font-display text-headline-md text-pure-white uppercase">
                FITNESS 1ST GYM
              </span>
            </div>
            <p className="font-body text-body-lg text-primary">
              &ldquo;Stronger Every Day. Better Every Rep.&rdquo;
            </p>
            <p className="font-body text-body-sm text-muted-gray max-w-sm">
              Shop No. 1, Yashodeep Heights, Sector 29C, Amrut Dham, Gothivali Village, Sector 30,
              Airoli, Navi Mumbai, Maharashtra 400701.
            </p>
          </div>

          <div className="md:col-span-4 flex flex-col gap-3">
            <span className="font-label text-label-sm text-primary uppercase tracking-widest">
              Quick Navigation
            </span>
            <div className="grid grid-cols-2 gap-2">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="font-body text-body-sm text-muted-gray hover:text-pure-white transition-colors py-1"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div className="md:col-span-3 flex flex-col gap-3">
            <span className="font-label text-label-sm text-primary uppercase tracking-widest">
              Connect
            </span>
            <a
              href={PHONE_TEL}
              className="inline-flex items-center gap-2 font-body text-body-md text-pure-white hover:text-primary transition-colors tabular-nums"
            >
              <Phone className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
              <span>{PHONE_DISPLAY}</span>
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-body text-body-sm text-muted-gray hover:text-pure-white transition-colors"
            >
              <Instagram className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
              <span>@fitness1stgym (Instagram)</span>
            </a>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-body text-body-sm text-muted-gray">
            © 2026 FITNESS 1ST GYM. All Rights Reserved.
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-deep-black border border-subtle-border text-pure-white font-label text-label-sm uppercase tracking-wider hover:border-primary hover:text-primary transition-colors cursor-pointer whitespace-nowrap"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-4 h-4 shrink-0" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
