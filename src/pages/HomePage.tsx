import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { ExpertiseIcon } from '../components/ExpertiseIcon';
import { LanguageSwitcher } from '../components/LanguageSwitcher';
import { ResilientImage } from '../components/ResilientImage';
import { TRANSLATIONS } from '../data/i18n';
import { IMAGES } from '../data/riioData';
import { Language, NavigateFn } from '../types';

interface HomePageProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  onNavigate: NavigateFn;
}

export function HomePage({ lang, onChangeLang, onNavigate }: HomePageProps) {
  const t = TRANSLATIONS[lang];
  const featuredProjects = [t.projects.hangar, t.projects.creche];

  return (
    <>
      {/* HERO SECTION */}
      <section className="relative bg-charcoal text-inverse-on-surface border-b border-outline-variant overflow-hidden">
        <div className="absolute inset-0">
          <ResilientImage
            src={IMAGES.heroArchitecture}
            alt={t.home.heroImageAlt}
            className="w-full h-full object-cover opacity-45"
            fallbackLabel={t.home.heroImageFallback}
          />
          <div className="absolute inset-0 bg-charcoal opacity-60" />
        </div>

        <div className="relative max-w-7xl mx-auto px-5 md:px-12 py-16 md:py-24 lg:py-32">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
            <div className="flex items-center gap-3">
              <span className="w-8 h-0.5 bg-brand-red inline-block shrink-0" />
              <span className="font-mono text-mono-sm text-inverse-on-surface tracking-widest uppercase">
                {t.home.heroKicker}
              </span>
            </div>
            <LanguageSwitcher lang={lang} onChangeLang={onChangeLang} variant="dark" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8 flex flex-col gap-6">
              <h1 className="font-display text-display-xl text-inverse-on-surface text-balance">
                {t.home.heroTitle}
              </h1>
              <p className="font-body text-body-lg text-light-gray max-w-prose text-pretty">
                {t.home.heroSubtitle}
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('expertises')}
                  className="inline-flex items-center gap-3 bg-primary-container text-on-primary-container hover:bg-primary px-6 py-3.5 rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span className="font-label text-label-lg">{t.home.heroCtaPrimary}</span>
                  <ArrowRight className="w-4 h-4 shrink-0 rtl:rotate-180" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('projets')}
                  className="inline-flex items-center justify-center border border-inverse-on-surface text-inverse-on-surface hover:bg-inverse-on-surface hover:text-charcoal px-6 py-3.5 rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span className="font-label text-label-lg">{t.home.heroCtaSecondary}</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-4 lg:border-s lg:border-outline lg:ps-8 flex flex-col gap-4">
              <span className="font-mono text-mono-sm text-light-gray uppercase tracking-widest tabular-nums">
                {t.home.heroRefLabel}
              </span>
              <p className="font-body text-body-sm text-light-gray">{t.motto}</p>
              <div className="grid grid-cols-2 gap-4 pt-3 border-t border-outline">
                <div>
                  <span className="font-mono text-mono-sm text-light-gray block">
                    {t.home.heroDisciplinesLabel}
                  </span>
                  <span className="font-headline text-headline-sm text-inverse-on-surface">
                    {t.home.heroDisciplinesValue}
                  </span>
                </div>
                <div>
                  <span className="font-mono text-mono-sm text-light-gray block">
                    {t.home.heroMethodLabel}
                  </span>
                  <span className="font-headline text-headline-sm text-inverse-on-surface">
                    {t.home.heroMethodValue}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION SECTION */}
      <section className="bg-surface tech-grid-bg border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-5 md:px-12 py-16 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 flex flex-col gap-4">
              <span className="font-mono text-mono-sm text-deep-red uppercase tracking-widest">
                {t.home.introKicker}
              </span>
              <h2 className="font-headline text-headline-lg text-on-surface text-balance">
                {t.home.introTitle}
              </h2>
            </div>
            <div className="lg:col-span-7 flex flex-col gap-10">
              <p className="font-body text-body-lg text-on-surface-variant text-pretty">
                {t.home.introText}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 border-t border-outline-variant pt-8">
                {t.home.introPillars.map((pillar) => (
                  <div key={pillar.num} className="flex flex-col gap-2">
                    <span className="font-mono text-mono-sm text-deep-red tabular-nums">
                      {pillar.num}
                    </span>
                    <h3 className="font-headline text-body-sm font-semibold text-on-surface">
                      {pillar.title}
                    </h3>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EXPERTISE PREVIEW (6 SERVICE BLOCKS) */}
      <section className="bg-surface-container-low border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-5 md:px-12 py-16 md:py-24 flex flex-col gap-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="flex flex-col gap-3 max-w-2xl">
              <span className="font-mono text-mono-sm text-deep-red uppercase tracking-widest">
                {t.home.expertisesKicker}
              </span>
              <h2 className="font-headline text-headline-lg text-on-surface text-balance">
                {t.home.expertisesTitle}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('expertises')}
              className="inline-flex items-center gap-2 font-label text-label-lg text-on-surface hover:text-deep-red transition-colors duration-150 shrink-0 cursor-pointer"
            >
              <span>{t.home.expertisesAllLink}</span>
              <ArrowRight className="w-4 h-4 shrink-0 rtl:rotate-180" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {t.expertisesPage.items.map((exp) => (
              <button
                key={exp.id}
                type="button"
                onClick={() => onNavigate('expertises', { anchor: exp.id })}
                className="group text-start bg-surface border border-outline-variant hover:border-charcoal p-8 flex flex-col justify-between gap-8 transition-colors duration-150 h-full cursor-pointer"
              >
                <div className="flex items-start justify-between gap-4 w-full">
                  <ExpertiseIcon slug={exp.id} className="w-12 h-12 text-on-surface" />
                  <span className="font-mono text-mono-sm text-deep-red tabular-nums">
                    {exp.index}
                  </span>
                </div>
                <div className="flex flex-col gap-3">
                  <h3 className="font-headline text-headline-sm text-on-surface group-hover:text-deep-red transition-colors duration-150">
                    {exp.shortTitle}
                  </h3>
                  <p className="font-body text-body-md text-on-surface-variant">{exp.shortDesc}</p>
                </div>
                <div className="pt-4 border-t border-outline-variant flex items-center justify-between w-full text-label-lg font-label text-on-surface group-hover:text-deep-red">
                  <span>{t.home.expertiseCardAction}</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0 rtl:-rotate-90" aria-hidden="true" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED PROJECTS */}
      <section className="bg-surface border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-5 md:px-12 py-16 md:py-24 flex flex-col gap-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="flex flex-col gap-3 max-w-2xl">
              <span className="font-mono text-mono-sm text-deep-red uppercase tracking-widest">
                {t.home.projectsKicker}
              </span>
              <h2 className="font-headline text-headline-lg text-on-surface text-balance">
                {t.home.projectsTitle}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('projets')}
              className="inline-flex items-center gap-2 font-label text-label-lg text-on-surface hover:text-deep-red transition-colors duration-150 shrink-0 cursor-pointer"
            >
              <span>{t.home.projectsAllLink}</span>
              <ArrowRight className="w-4 h-4 shrink-0 rtl:rotate-180" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            {featuredProjects.map((project) => (
              <article
                key={project.key}
                className="bg-surface-container-low border border-outline-variant flex flex-col justify-between h-full"
              >
                <div>
                  <div className="relative aspect-video w-full overflow-hidden border-b border-outline-variant bg-charcoal">
                    <ResilientImage
                      src={project.image}
                      alt={project.imageAlt}
                      className="w-full h-full object-cover"
                      fallbackLabel={project.homeTitle}
                    />
                    <span className="absolute bottom-3 start-3 bg-charcoal text-inverse-on-surface px-2.5 py-1 font-mono text-mono-sm">
                      {t.home.projectCaption}
                    </span>
                  </div>
                  <div className="p-8 flex flex-col gap-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-mono-sm text-deep-red uppercase">
                        {project.homeTag}
                      </span>
                      <span className="font-mono text-mono-sm text-on-surface-variant">
                        {project.shortLocation}
                      </span>
                    </div>
                    <h3 className="font-headline text-headline-md text-on-surface">
                      {project.homeTitle}
                    </h3>
                    <p className="font-body text-body-md text-on-surface-variant text-pretty">
                      {project.shortDesc}
                    </p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-3 border-t border-outline-variant font-body text-body-sm text-on-surface">
                      {project.highlights.map((item, idx) => (
                        <li
                          key={item}
                          className={`flex items-center gap-2 ${
                            project.highlights.length % 2 === 1 &&
                            idx === project.highlights.length - 1
                              ? 'sm:col-span-2'
                              : ''
                          }`}
                        >
                          <span className="w-1.5 h-1.5 bg-brand-red shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <footer className="px-8 pb-8 pt-4">
                  <button
                    type="button"
                    onClick={() => onNavigate('detail-projet', { projet: project.key })}
                    className="inline-flex items-center justify-center gap-2 bg-secondary text-on-secondary hover:bg-brand-red px-6 py-3 rounded-sm font-label text-label-lg transition-colors duration-150 cursor-pointer"
                  >
                    <span>{t.home.projectAction}</span>
                    <ArrowRight className="w-4 h-4 shrink-0 rtl:rotate-180" aria-hidden="true" />
                  </button>
                </footer>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* BIM SECTION */}
      <section className="bg-charcoal text-inverse-on-surface tech-grid-dark border-b border-dark-graphite">
        <div className="max-w-7xl mx-auto px-5 md:px-12 py-16 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 flex flex-col gap-6">
              <span className="font-mono text-mono-sm text-light-gray uppercase tracking-widest">
                {t.home.bimKicker}
              </span>
              <h2 className="font-headline text-headline-lg text-inverse-on-surface text-balance">
                {t.home.bimTitle}
              </h2>
              <p className="font-body text-body-lg text-light-gray text-pretty">
                {t.home.bimText}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                {t.home.bimPillars.map((item) => (
                  <div
                    key={item.num}
                    className="border border-dark-graphite bg-dark-graphite p-5 flex items-center gap-3"
                  >
                    <span className="font-mono text-mono-sm text-light-gray tabular-nums">
                      {item.num}
                    </span>
                    <span className="font-label text-label-lg text-inverse-on-surface">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:col-span-6">
              <div className="border border-dark-graphite bg-dark-graphite p-2">
                <ResilientImage
                  src={IMAGES.bimEngineering}
                  alt={t.home.bimImageAlt}
                  className="w-full aspect-[4/3] object-cover"
                  fallbackLabel={t.home.bimImageFallback}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROCESS SECTION */}
      <section className="bg-surface border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-5 md:px-12 py-16 md:py-24 flex flex-col gap-12">
          <div className="flex flex-col gap-3 max-w-2xl">
            <span className="font-mono text-mono-sm text-deep-red uppercase tracking-widest">
              {t.home.processKicker}
            </span>
            <h2 className="font-headline text-headline-lg text-on-surface text-balance">
              {t.home.processTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-s border-outline-variant">
            {t.home.processSteps.map((step) => (
              <div
                key={step.index}
                className="border-e border-b border-outline-variant p-8 flex flex-col gap-4"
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

      {/* FINAL CTA */}
      <section className="bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-5 md:px-12 py-16 md:py-24">
          <div className="bg-surface border border-outline-variant p-8 md:p-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="flex flex-col gap-3 max-w-2xl">
              <span className="font-mono text-mono-sm text-deep-red uppercase tracking-widest">
                {t.home.finalCtaKicker}
              </span>
              <h2 className="font-headline text-headline-lg text-on-surface text-balance">
                {t.home.finalCtaTitle}
              </h2>
              <p className="font-body text-body-lg text-on-surface-variant text-pretty">
                {t.home.finalCtaText}
              </p>
            </div>
            <div className="shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('contact', { anchor: 'formulaire-contact' })}
                className="inline-flex items-center gap-3 bg-primary-container text-on-primary-container hover:bg-primary px-7 py-4 rounded-sm transition-colors duration-150 cursor-pointer"
              >
                <span className="font-label text-label-lg">{t.home.finalCtaButton}</span>
                <ArrowRight className="w-4 h-4 shrink-0 rtl:rotate-180" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
