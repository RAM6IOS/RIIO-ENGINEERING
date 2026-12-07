import { ArrowRight } from 'lucide-react';
import { LanguageSwitcher } from '../components/LanguageSwitcher';
import { ResilientImage } from '../components/ResilientImage';
import { TRANSLATIONS } from '../data/i18n';
import { ExpertiseSlug, Language, NavigateFn } from '../types';

interface ExpertisesPageProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  onNavigate: NavigateFn;
}

export function ExpertisesPage({ lang, onChangeLang, onNavigate }: ExpertisesPageProps) {
  const t = TRANSLATIONS[lang];

  const scrollToSection = (id: ExpertiseSlug) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      {/* HERO */}
      <section className="bg-surface tech-grid-bg border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-5 md:px-12 py-16 md:py-24 flex flex-col gap-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="w-8 h-0.5 bg-brand-red inline-block shrink-0" />
              <span className="font-mono text-mono-sm text-deep-red uppercase tracking-widest">
                {t.expertisesPage.kicker}
              </span>
            </div>
            <LanguageSwitcher lang={lang} onChangeLang={onChangeLang} variant="light" />
          </div>

          <h1 className="font-display text-display-lg text-on-surface max-w-4xl text-balance">
            {t.expertisesPage.title}
          </h1>

          {/* Anchor Quick Nav */}
          <div className="flex flex-wrap gap-2 pt-4">
            {t.expertisesPage.items.map((exp) => (
              <button
                key={exp.id}
                type="button"
                onClick={() => scrollToSection(exp.id)}
                className="border border-outline-variant bg-surface hover:border-charcoal px-4 py-2 font-mono text-mono-sm text-on-surface transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
              >
                {exp.index}. {exp.shortTitle}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* EXPERTISE SECTIONS */}
      {t.expertisesPage.items.map((exp, idx) => {
        const isEven = idx % 2 === 1;
        return (
          <section
            key={exp.id}
            id={exp.id}
            className={`${
              isEven ? 'bg-surface-container-low' : 'bg-surface'
            } border-b border-outline-variant scroll-mt-20`}
          >
            <div className="max-w-7xl mx-auto px-5 md:px-12 py-16 md:py-20 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className={`lg:col-span-5 ${exp.imageOnLeft ? '' : 'order-1 lg:order-2'}`}>
                <div
                  className={`border border-outline-variant ${
                    isEven ? 'bg-surface' : 'bg-surface-container-low'
                  } p-2`}
                >
                  <ResilientImage
                    src={exp.image}
                    alt={exp.imageAlt}
                    className="w-full aspect-[4/3] object-cover"
                    fallbackLabel={exp.fullTitle}
                  />
                </div>
              </div>

              <div
                className={`lg:col-span-7 flex flex-col gap-5 ${
                  exp.imageOnLeft ? '' : 'order-2 lg:order-1'
                }`}
              >
                <span className="font-mono text-mono-sm text-deep-red uppercase tracking-widest">
                  {exp.kicker}
                </span>
                <h2 className="font-headline text-headline-lg text-on-surface">{exp.fullTitle}</h2>
                <p className="font-body text-body-lg text-on-surface-variant text-pretty">
                  {exp.longDesc}
                </p>
                <div className="border-t border-outline-variant pt-4">
                  <span className="font-mono text-mono-sm text-on-surface-variant uppercase block mb-3">
                    {t.expertisesPage.applicationsHeading}
                  </span>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 font-body text-body-sm text-on-surface">
                    {exp.applications.map((app) => (
                      <li key={app} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-brand-red shrink-0" />
                        <span>{app}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate('contact', {
                        type: exp.id,
                        anchor: 'formulaire-contact',
                      })
                    }
                    className="inline-flex items-center gap-2 bg-primary-container text-on-primary-container hover:bg-primary px-6 py-3 rounded-sm font-label text-label-lg transition-colors duration-150 cursor-pointer"
                  >
                    <span>{t.expertisesPage.ctaButton}</span>
                    <ArrowRight className="w-4 h-4 shrink-0 rtl:rotate-180" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </section>
        );
      })}
    </>
  );
}
