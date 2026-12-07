import { ArrowUp } from 'lucide-react';
import { TRANSLATIONS } from '../data/i18n';
import { COMPANY_INFO, IMAGES } from '../data/riioData';
import { Language, NavigateFn } from '../types';
import { LanguageSwitcher } from './LanguageSwitcher';
import { ResilientImage } from './ResilientImage';

interface FooterProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  onNavigate: NavigateFn;
}

export function Footer({ lang, onChangeLang, onNavigate }: FooterProps) {
  const t = TRANSLATIONS[lang];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-charcoal text-inverse-on-surface border-t border-dark-graphite">
      <div className="max-w-7xl mx-auto px-5 md:px-12 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-4 flex flex-col gap-5">
          <div className="flex items-center gap-3.5">
            <ResilientImage
              src={IMAGES.logo}
              alt="Logo RIIO ENGINEERING"
              className="w-11 h-11 object-contain rounded-sm shrink-0"
              variant="logo"
            />
            <div className="flex flex-col leading-none" dir="ltr">
              <span className="font-headline font-bold text-body-lg text-inverse-on-surface">
                {COMPANY_INFO.shortName}
              </span>
              <span className="font-mono text-mono-sm text-light-gray tracking-widest uppercase">
                {COMPANY_INFO.tagline}
              </span>
            </div>
          </div>
          <p className="font-body text-body-sm text-light-gray max-w-sm">
            {t.footer.description}
          </p>
          <span className="font-mono text-mono-sm text-light-gray">{t.footer.locationFull}</span>
        </div>

        <div className="lg:col-span-2 flex flex-col gap-3">
          <span className="font-mono text-mono-sm text-light-gray uppercase tracking-widest">
            {t.footer.navHeading}
          </span>
          {t.nav.items.map((link) => (
            <a
              key={link.route}
              href={`#${link.route}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(link.route);
              }}
              className="font-body text-body-sm text-light-gray hover:text-inverse-on-surface transition-colors duration-150"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="lg:col-span-3 flex flex-col gap-3">
          <span className="font-mono text-mono-sm text-light-gray uppercase tracking-widest">
            {t.footer.expertisesHeading}
          </span>
          {t.expertisesPage.items.map((exp) => (
            <a
              key={exp.id}
              href={`#expertises-${exp.id}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('expertises', { anchor: exp.id });
              }}
              className="font-body text-body-sm text-light-gray hover:text-inverse-on-surface transition-colors duration-150"
            >
              {exp.shortTitle}
            </a>
          ))}
        </div>

        <div className="lg:col-span-3 flex flex-col gap-3">
          <span className="font-mono text-mono-sm text-light-gray uppercase tracking-widest">
            {t.footer.contactHeading}
          </span>
          {COMPANY_INFO.phones.map((phone) => (
            <a
              key={phone.href}
              href={phone.href}
              dir="ltr"
              className="font-body text-body-sm text-light-gray hover:text-inverse-on-surface tabular-nums transition-colors duration-150 self-start"
            >
              {phone.display}
            </a>
          ))}
          <a
            href={`mailto:${COMPANY_INFO.email}`}
            dir="ltr"
            className="font-body text-body-sm text-light-gray hover:text-inverse-on-surface transition-colors duration-150 self-start"
          >
            {COMPANY_INFO.email}
          </a>
          <span className="font-body text-body-sm text-light-gray">{t.footer.locationShort}</span>
          <div className="pt-3 flex items-center gap-3">
            <span className="font-mono text-mono-sm text-light-gray">
              {t.footer.languageHeading}
            </span>
            <LanguageSwitcher lang={lang} onChangeLang={onChangeLang} variant="dark" />
          </div>
        </div>
      </div>

      <div className="border-t border-dark-graphite">
        <div className="max-w-7xl mx-auto px-5 md:px-12 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="font-body text-body-sm text-light-gray">{t.footer.copyright}</span>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 font-mono text-mono-sm text-light-gray hover:text-inverse-on-surface transition-colors duration-150 cursor-pointer"
          >
            <span>{t.footer.backToTop}</span>
            <ArrowUp className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
