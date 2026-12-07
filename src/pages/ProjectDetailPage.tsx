import { ArrowLeft, MapPin } from 'lucide-react';
import { LanguageSwitcher } from '../components/LanguageSwitcher';
import { ResilientImage } from '../components/ResilientImage';
import { TRANSLATIONS } from '../data/i18n';
import { Language, NavigateFn, ProjectKey } from '../types';

interface ProjectDetailPageProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  projectKey: ProjectKey;
  onSelectProject: (key: ProjectKey) => void;
  onNavigate: NavigateFn;
}

export function ProjectDetailPage({
  lang,
  onChangeLang,
  projectKey,
  onSelectProject,
  onNavigate,
}: ProjectDetailPageProps) {
  const t = TRANSLATIONS[lang];
  const project = t.projects[projectKey];
  const projectList = [t.projects.hangar, t.projects.creche];

  const handleRelatedClick = () => {
    onSelectProject(project.relatedKey);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* BREADCRUMB & PROJECT SWITCHER */}
      <section className="bg-surface-container-low border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-5 md:px-12 py-4 flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => onNavigate('projets')}
            className="inline-flex items-center gap-2 font-mono text-mono-sm text-on-surface hover:text-deep-red transition-colors duration-150 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 shrink-0 rtl:rotate-180" aria-hidden="true" />
            <span>{t.projectDetailPage.backToProjects}</span>
          </button>
          <div className="flex flex-wrap items-center gap-2">
            {projectList.map((item) => {
              const active = item.key === projectKey;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => onSelectProject(item.key)}
                  aria-pressed={active}
                  className={`px-4 py-2 font-mono text-mono-sm border rounded-sm transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                    active
                      ? 'border-charcoal bg-charcoal text-inverse-on-surface'
                      : 'border-outline-variant bg-surface text-on-surface hover:border-charcoal'
                  }`}
                >
                  {item.switchLabel}
                </button>
              );
            })}
            <LanguageSwitcher lang={lang} onChangeLang={onChangeLang} variant="light" />
          </div>
        </div>
      </section>

      {/* PROJECT HERO */}
      <section className="bg-surface tech-grid-bg border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-5 md:px-12 py-12 md:py-16 flex flex-col gap-8">
          <div className="flex flex-col gap-3">
            <span className="font-mono text-mono-sm text-deep-red uppercase tracking-widest">
              {project.detailCategory}
            </span>
            <h1 className="font-display text-display-lg text-on-surface text-balance">
              {project.detailTitle}
            </h1>
            <div className="flex items-center gap-2 font-mono text-mono-sm text-on-surface-variant">
              <MapPin className="w-4 h-4 text-deep-red shrink-0" aria-hidden="true" />
              <span>{project.fullLocation}</span>
            </div>
          </div>

          <div className="relative border border-outline-variant bg-charcoal overflow-hidden">
            <ResilientImage
              src={project.image}
              alt={project.imageAlt}
              className="w-full aspect-[16/9] max-h-[540px] object-cover"
              fallbackLabel={project.detailTitle}
            />
            <span className="absolute bottom-4 start-4 bg-charcoal text-inverse-on-surface px-3 py-1.5 font-mono text-mono-sm">
              {t.projectDetailPage.caption}
            </span>
          </div>
        </div>
      </section>

      {/* OVERVIEW & TECHNICAL HIGHLIGHTS */}
      <section className="bg-surface border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-5 md:px-12 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 flex flex-col gap-6">
            <span className="font-mono text-mono-sm text-deep-red uppercase tracking-widest">
              {t.projectDetailPage.overviewKicker}
            </span>
            <h2 className="font-headline text-headline-lg text-on-surface">
              {t.projectDetailPage.overviewTitle}
            </h2>
            <p className="font-body text-body-lg text-on-surface-variant text-pretty">
              {project.shortDesc}
            </p>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              {project.detailText}
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-surface-container-low border border-outline-variant p-8 flex flex-col gap-5">
              <span className="font-mono text-mono-sm text-deep-red uppercase tracking-widest">
                {t.projectDetailPage.highlightsTitle}
              </span>
              <ul className="flex flex-col gap-3 font-body text-body-md text-on-surface">
                {project.highlights.map((item, idx) => (
                  <li
                    key={item}
                    className={`flex items-center gap-3 ${
                      idx < project.highlights.length - 1
                        ? 'border-b border-outline-variant pb-3'
                        : ''
                    }`}
                  >
                    <span className="w-2 h-2 bg-brand-red shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ARCHITECTURAL / STRUCTURAL SCHEMATIC */}
      <section className="bg-surface-container-low border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-5 md:px-12 py-16 md:py-20 flex flex-col gap-8">
          <div className="flex flex-col gap-2">
            <span className="font-mono text-mono-sm text-deep-red uppercase tracking-widest">
              {t.projectDetailPage.schematicKicker}
            </span>
            <h2 className="font-headline text-headline-md text-on-surface">
              {t.projectDetailPage.schematicTitle}
            </h2>
          </div>

          <div className="bg-surface border border-outline-variant p-6 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8" dir="ltr">
              {projectKey === 'hangar' ? (
                <svg
                  className="w-full h-auto max-h-72 text-on-surface"
                  viewBox="0 0 640 240"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  role="img"
                  aria-label={project.schematicAriaLabel}
                >
                  <line x1="40" y1="200" x2="600" y2="200" stroke="#777777" strokeDasharray="6 4" />
                  <polyline points="80,200 80,80 320,35 560,80 560,200" />
                  <line x1="80" y1="80" x2="560" y2="80" stroke="#777777" />
                  <line x1="320" y1="35" x2="320" y2="80" stroke="#E10600" />
                  <rect x="380" y="135" width="180" height="8" stroke="#E10600" />
                  <line x1="380" y1="143" x2="380" y2="200" stroke="#E10600" />
                  <text
                    x="95"
                    y="190"
                    fill="#171717"
                    stroke="none"
                    fontFamily="IBM Plex Sans Arabic, Source Code Pro, monospace"
                    fontSize="11"
                  >
                    {project.schematicLabels[0]}
                  </text>
                  <text
                    x="395"
                    y="125"
                    fill="#E10600"
                    stroke="none"
                    fontFamily="IBM Plex Sans Arabic, Source Code Pro, monospace"
                    fontSize="11"
                  >
                    {project.schematicLabels[1]}
                  </text>
                </svg>
              ) : (
                <svg
                  className="w-full h-auto max-h-72 text-on-surface"
                  viewBox="0 0 640 240"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  role="img"
                  aria-label={project.schematicAriaLabel}
                >
                  <line x1="40" y1="200" x2="600" y2="200" stroke="#777777" strokeDasharray="6 4" />
                  <rect x="100" y="120" width="440" height="80" />
                  <rect x="100" y="45" width="440" height="75" />
                  <line x1="100" y1="120" x2="540" y2="120" stroke="#E10600" strokeWidth="2" />
                  <line x1="250" y1="45" x2="250" y2="200" stroke="#777777" />
                  <line x1="400" y1="45" x2="400" y2="200" stroke="#777777" />
                  <text
                    x="120"
                    y="165"
                    fill="#171717"
                    stroke="none"
                    fontFamily="IBM Plex Sans Arabic, Source Code Pro, monospace"
                    fontSize="11"
                  >
                    {project.schematicLabels[0]}
                  </text>
                  <text
                    x="120"
                    y="90"
                    fill="#E10600"
                    stroke="none"
                    fontFamily="IBM Plex Sans Arabic, Source Code Pro, monospace"
                    fontSize="11"
                  >
                    {project.schematicLabels[1]}
                  </text>
                </svg>
              )}
            </div>
            <div className="lg:col-span-4 flex flex-col gap-3 border-t lg:border-t-0 lg:border-s border-outline-variant pt-6 lg:pt-0 lg:ps-8">
              <span className="font-mono text-mono-sm text-on-surface-variant uppercase">
                {t.projectDetailPage.methodNoteTitle}
              </span>
              <p className="font-body text-body-sm text-on-surface-variant">
                {t.projectDetailPage.methodNoteText}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* RELATED PROJECT & CONSULTATION CTA */}
      <section className="bg-surface">
        <div className="max-w-7xl mx-auto px-5 md:px-12 py-16 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex flex-col gap-2">
            <span className="font-mono text-mono-sm text-deep-red uppercase">
              {t.projectDetailPage.relatedKicker}
            </span>
            <h2 className="font-headline text-headline-md text-on-surface">
              {project.relatedTitle}
            </h2>
          </div>
          <div className="flex flex-wrap gap-4 shrink-0">
            <button
              type="button"
              onClick={handleRelatedClick}
              className="border border-outline-variant hover:border-charcoal px-6 py-3 rounded-sm font-label text-label-lg text-on-surface transition-colors duration-150 cursor-pointer whitespace-nowrap"
            >
              {t.projectDetailPage.relatedButton}
            </button>
            <button
              type="button"
              onClick={() =>
                onNavigate('contact', {
                  type: projectKey === 'hangar' ? 'charpente-metallique' : 'beton-arme',
                  anchor: 'formulaire-contact',
                })
              }
              className="bg-primary-container text-on-primary-container hover:bg-primary px-6 py-3 rounded-sm font-label text-label-lg transition-colors duration-150 cursor-pointer whitespace-nowrap"
            >
              {t.projectDetailPage.consultButton}
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
