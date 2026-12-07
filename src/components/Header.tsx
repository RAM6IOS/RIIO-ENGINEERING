import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { TRANSLATIONS } from '../data/i18n';
import { COMPANY_INFO, IMAGES } from '../data/riioData';
import { Language, NavigateFn, PageRoute } from '../types';
import { LanguageSwitcher } from './LanguageSwitcher';
import { ResilientImage } from './ResilientImage';

interface HeaderProps {
  currentRoute: PageRoute;
  lang: Language;
  onChangeLang: (lang: Language) => void;
  onNavigate: NavigateFn;
}

export function Header({ currentRoute, lang, onChangeLang, onNavigate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = TRANSLATIONS[lang];

  const isNavActive = (route: PageRoute) => {
    if (route === 'projets' && currentRoute === 'detail-projet') return true;
    return currentRoute === route;
  };

  const handleLinkClick = (route: PageRoute, anchor?: string) => {
    setMobileMenuOpen(false);
    onNavigate(route, anchor ? { anchor } : undefined);
  };

  const handleQuoteClick = () => {
    setMobileMenuOpen(false);
    if (currentRoute === 'contact') {
      const formEl = document.getElementById('formulaire-contact');
      if (formEl) {
        formEl.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    onNavigate('contact', { anchor: 'formulaire-contact' });
  };

  return (
    <header className="sticky top-0 z-50 bg-surface border-b border-outline-variant">
      <div className="max-w-7xl mx-auto px-5 md:px-12 h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Mark */}
        <a
          href="#accueil"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('accueil');
          }}
          className="flex items-center gap-3.5 shrink-0 focus-visible:outline-2 focus-visible:outline-brand-red focus-visible:outline-offset-4"
          aria-label={t.nav.homeAriaLabel}
        >
          <ResilientImage
            src={IMAGES.logo}
            alt="Logo RIIO ENGINEERING"
            className="w-10 h-10 object-contain rounded-sm shrink-0"
            variant="logo"
          />
          <div className="flex flex-col leading-none whitespace-nowrap" dir="ltr">
            <span className="font-headline font-bold text-body-md tracking-tight text-on-surface">
              {COMPANY_INFO.shortName}
            </span>
            <span className="font-mono text-mono-sm text-on-surface-variant tracking-widest uppercase">
              {COMPANY_INFO.tagline}
            </span>
          </div>
        </a>

        {/* Zone 2: Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8" aria-label={t.nav.mainNavAria}>
          {t.nav.items.map((item) => {
            const active = isNavActive(item.route);
            return (
              <a
                key={item.route}
                href={`#${item.route}`}
                aria-current={active ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.route);
                }}
                className={`font-label text-label-lg py-1 whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-brand-red focus-visible:outline-offset-4 ${
                  active
                    ? 'text-deep-red border-b-2 border-brand-red'
                    : 'text-on-surface hover:text-deep-red'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Primary Action & Mobile Drawer Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handleQuoteClick}
            className="hidden sm:inline-flex items-center justify-center bg-primary-container text-on-primary-container hover:bg-primary px-5 py-2.5 rounded-sm font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-charcoal focus-visible:outline-offset-2"
          >
            {t.nav.cta}
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-drawer"
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 border border-outline-variant bg-surface text-on-surface hover:border-charcoal rounded-sm transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-brand-red"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-drawer"
          className="lg:hidden border-t border-outline-variant bg-surface px-5 py-6"
        >
          <nav className="flex flex-col gap-3" aria-label={t.nav.mobileNavAria}>
            {t.nav.items.map((item) => {
              const active = isNavActive(item.route);
              return (
                <a
                  key={item.route}
                  href={`#${item.route}`}
                  aria-current={active ? 'page' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.route);
                  }}
                  className={`font-label text-label-lg py-2.5 ps-3 transition-colors duration-150 ${
                    active
                      ? 'text-deep-red border-s-2 border-brand-red font-semibold'
                      : 'text-on-surface hover:text-deep-red'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <div className="pt-2 pb-1 flex items-center justify-between border-t border-outline-variant mt-1">
              <span className="font-mono text-mono-sm text-on-surface-variant">
                {t.nav.languageLabel}
              </span>
              <LanguageSwitcher lang={lang} onChangeLang={onChangeLang} variant="light" />
            </div>
            <button
              type="button"
              onClick={handleQuoteClick}
              className="mt-2 inline-flex items-center justify-center bg-primary-container text-on-primary-container hover:bg-primary px-5 py-3 rounded-sm font-label text-label-lg cursor-pointer transition-colors duration-150"
            >
              {t.nav.cta}
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
