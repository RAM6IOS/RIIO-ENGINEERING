import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { LanguageSwitcher } from '../components/LanguageSwitcher';
import { ResilientImage } from '../components/ResilientImage';
import { TRANSLATIONS } from '../data/i18n';
import { Language, NavigateFn, ProjectCategory } from '../types';

interface ProjectsPageProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  onNavigate: NavigateFn;
}

export function ProjectsPage({ lang, onChangeLang, onNavigate }: ProjectsPageProps) {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('all');
  const t = TRANSLATIONS[lang];
  const allProjects = [t.projects.hangar, t.projects.creche];
  const visibleProjects = allProjects.filter(
    (p) => activeFilter === 'all' || p.filterCategory === activeFilter
  );

  return (
    <>
      {/* HERO */}
      <section className="bg-surface tech-grid-bg border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-5 md:px-12 py-16 md:py-24 flex flex-col gap-8">
          <div className="flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="w-8 h-0.5 bg-brand-red inline-block shrink-0" />
                <span className="font-mono text-mono-sm text-deep-red uppercase tracking-widest">
                  {t.projectsPage.kicker}
                </span>
              </div>
              <LanguageSwitcher lang={lang} onChangeLang={onChangeLang} variant="light" />
            </div>
            <h1 className="font-display text-display-lg text-on-surface max-w-4xl text-balance">
              {t.projectsPage.title}
            </h1>
            <p className="font-body text-body-lg text-on-surface-variant max-w-2xl">
              {t.projectsPage.subtitle}
            </p>
          </div>

          {/* FILTER INTERFACE */}
          <div
            className="flex flex-wrap items-center gap-3 pt-2"
            role="tablist"
            aria-label={t.projectsPage.filterAriaLabel}
          >
            {t.projectsPage.filters.map((option) => {
              const active = activeFilter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(option.id)}
                  className={`px-5 py-2.5 rounded-sm font-mono text-mono-sm border transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-charcoal text-inverse-on-surface border-charcoal'
                      : 'bg-surface text-on-surface border-outline-variant hover:border-charcoal'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* PROJECTS GRID */}
      <section className="bg-surface-container-low border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-5 md:px-12 py-16 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            {visibleProjects.map((project) => (
              <article
                key={project.key}
                className="bg-surface border border-outline-variant flex flex-col justify-between h-full"
              >
                <div>
                  <div className="relative aspect-video w-full overflow-hidden border-b border-outline-variant bg-charcoal">
                    <ResilientImage
                      src={project.image}
                      alt={project.imageAlt}
                      className="w-full h-full object-cover"
                      fallbackLabel={project.portfolioTitle}
                    />
                    <span className="absolute bottom-3 start-3 bg-charcoal text-inverse-on-surface px-2.5 py-1 font-mono text-mono-sm">
                      {t.projectsPage.caption}
                    </span>
                  </div>
                  <div className="p-8 flex flex-col gap-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-mono-sm text-deep-red uppercase">
                        {project.portfolioTag}
                      </span>
                      <span className="font-mono text-mono-sm text-on-surface-variant">
                        {project.shortLocation}
                      </span>
                    </div>
                    <h2 className="font-headline text-headline-md text-on-surface">
                      {project.portfolioTitle}
                    </h2>
                    <p className="font-body text-body-md text-on-surface-variant text-pretty">
                      {project.portfolioDesc}
                    </p>
                  </div>
                </div>
                <footer className="px-8 pb-8 pt-4 border-t border-outline-variant flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => onNavigate('detail-projet', { projet: project.key })}
                    className="inline-flex items-center gap-2 bg-secondary text-on-secondary hover:bg-brand-red px-6 py-3 rounded-sm font-label text-label-lg transition-colors duration-150 cursor-pointer"
                  >
                    <span>{t.projectsPage.actionButton}</span>
                    <ArrowRight className="w-4 h-4 shrink-0 rtl:rotate-180" aria-hidden="true" />
                  </button>
                </footer>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-surface">
        <div className="max-w-7xl mx-auto px-5 md:px-12 py-16 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex flex-col gap-2">
            <h2 className="font-headline text-headline-md text-on-surface">
              {t.projectsPage.ctaTitle}
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              {t.projectsPage.ctaText}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('contact', { anchor: 'formulaire-contact' })}
            className="inline-flex items-center justify-center bg-primary-container text-on-primary-container hover:bg-primary px-6 py-3.5 rounded-sm font-label text-label-lg transition-colors duration-150 shrink-0 cursor-pointer whitespace-nowrap"
          >
            {t.projectsPage.ctaButton}
          </button>
        </div>
      </section>
    </>
  );
}
