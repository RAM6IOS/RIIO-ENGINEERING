import { LanguageSwitcher } from '../components/LanguageSwitcher';
import { ResilientImage } from '../components/ResilientImage';
import { TRANSLATIONS } from '../data/i18n';
import { IMAGES } from '../data/riioData';
import { Language, NavigateFn } from '../types';

interface AboutPageProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  onNavigate: NavigateFn;
}

export function AboutPage({ lang, onChangeLang, onNavigate }: AboutPageProps) {
  const t = TRANSLATIONS[lang];

  return (
    <>
      {/* PAGE HERO */}
      <section className="bg-surface tech-grid-bg border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-5 md:px-12 py-16 md:py-24">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <div className="flex items-center gap-3">
              <span className="w-8 h-0.5 bg-brand-red inline-block shrink-0" />
              <span className="font-mono text-mono-sm text-deep-red uppercase tracking-widest">
                {t.about.kicker}
              </span>
            </div>
            <LanguageSwitcher lang={lang} onChangeLang={onChangeLang} variant="light" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8 flex flex-col gap-5">
              <h1 className="font-display text-display-lg text-on-surface text-balance">
                {t.about.title}
              </h1>
            </div>
            <div className="lg:col-span-4 lg:border-s lg:border-outline-variant lg:ps-8">
              <p className="font-body text-body-md text-on-surface-variant">{t.about.subtitle}</p>
            </div>
          </div>
        </div>
      </section>

      {/* STUDIO IMAGE */}
      <section className="bg-surface border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-5 md:px-12 py-12">
          <div className="border border-outline-variant bg-charcoal overflow-hidden">
            <ResilientImage
              src={IMAGES.aboutStudio}
              alt={t.about.studioImageAlt}
              className="w-full aspect-[16/9] max-h-[540px] object-cover"
              fallbackLabel={t.about.studioImageFallback}
            />
          </div>
        </div>
      </section>

      {/* NOTRE PRÉSENTATION & NOTRE VISION */}
      <section className="bg-surface border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-5 md:px-12 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-6 flex flex-col gap-4 border-t-2 border-charcoal pt-6">
            <span className="font-mono text-mono-sm text-deep-red uppercase tracking-widest">
              {t.about.presentationKicker}
            </span>
            <h2 className="font-headline text-headline-lg text-on-surface">
              {t.about.presentationTitle}
            </h2>
            <p className="font-body text-body-lg text-on-surface-variant text-pretty">
              {t.about.presentationText}
            </p>
          </div>
          <div className="lg:col-span-6 flex flex-col gap-4 border-t-2 border-brand-red pt-6">
            <span className="font-mono text-mono-sm text-deep-red uppercase tracking-widest">
              {t.about.visionKicker}
            </span>
            <h2 className="font-headline text-headline-lg text-on-surface">
              {t.about.visionTitle}
            </h2>
            <p className="font-body text-body-lg text-on-surface-variant text-pretty">
              {t.about.visionText}
            </p>
            <p className="font-body text-body-md text-on-surface pt-2">{t.motto}</p>
          </div>
        </div>
      </section>

      {/* NOTRE APPROCHE */}
      <section className="bg-surface-container-low border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-5 md:px-12 py-16 md:py-24 flex flex-col gap-12">
          <div className="flex flex-col gap-3 max-w-2xl">
            <span className="font-mono text-mono-sm text-deep-red uppercase tracking-widest">
              {t.about.approachKicker}
            </span>
            <h2 className="font-headline text-headline-lg text-on-surface">
              {t.about.approachTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {t.about.approachSteps.map((step) => (
              <div
                key={step.index}
                className="bg-surface border border-outline-variant p-6 flex flex-col gap-3"
              >
                <span className="font-mono text-mono-sm text-deep-red tabular-nums">
                  {step.index}
                </span>
                <h3 className="font-headline text-headline-sm text-on-surface">{step.title}</h3>
                <p className="font-body text-body-sm text-on-surface-variant">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NOS VALEURS */}
      <section className="bg-charcoal text-inverse-on-surface border-b border-dark-graphite">
        <div className="max-w-7xl mx-auto px-5 md:px-12 py-16 md:py-24 flex flex-col gap-12">
          <div className="flex flex-col gap-3 max-w-2xl">
            <span className="font-mono text-mono-sm text-light-gray uppercase tracking-widest">
              {t.about.valuesKicker}
            </span>
            <h2 className="font-headline text-headline-lg text-inverse-on-surface">
              {t.about.valuesTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-s border-dark-graphite">
            {t.about.valuesList.map((val) => (
              <div
                key={val.index}
                className="border-e border-b border-dark-graphite p-8 flex flex-col gap-3"
              >
                <span className="font-mono text-mono-sm text-light-gray tabular-nums">
                  {val.index}
                </span>
                <h3 className="font-headline text-headline-sm text-inverse-on-surface">
                  {val.title}
                </h3>
                <p className="font-body text-body-sm text-light-gray">{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-surface">
        <div className="max-w-7xl mx-auto px-5 md:px-12 py-16 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex flex-col gap-2">
            <h2 className="font-headline text-headline-md text-on-surface">{t.about.ctaTitle}</h2>
            <p className="font-body text-body-md text-on-surface-variant">{t.about.ctaText}</p>
          </div>
          <div className="flex flex-wrap gap-4 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('expertises')}
              className="inline-flex items-center justify-center border border-outline-variant hover:border-charcoal px-6 py-3 rounded-sm font-label text-label-lg text-on-surface transition-colors duration-150 cursor-pointer whitespace-nowrap"
            >
              {t.about.ctaExpertises}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact', { anchor: 'formulaire-contact' })}
              className="inline-flex items-center justify-center bg-primary-container text-on-primary-container hover:bg-primary px-6 py-3 rounded-sm font-label text-label-lg transition-colors duration-150 cursor-pointer whitespace-nowrap"
            >
              {t.about.ctaContact}
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
