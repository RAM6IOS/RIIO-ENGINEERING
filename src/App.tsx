/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { TRANSLATIONS } from './data/i18n';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { ExpertisesPage } from './pages/ExpertisesPage';
import { HomePage } from './pages/HomePage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ExpertiseSlug, Language, NavigateFn, PageRoute, ProjectKey } from './types';

const LANG_STORAGE_KEY = 'riio_lang';

interface AppState {
  route: PageRoute;
  projectKey: ProjectKey;
  contactType: ExpertiseSlug | 'autre' | '';
  pendingAnchor?: string;
}

function getInitialLanguage(): Language {
  try {
    const params = new URLSearchParams(window.location.hash.split('?')[1] || '');
    const urlLang = params.get('lang');
    if (urlLang === 'ar' || urlLang === 'fr') return urlLang;
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'ar' || saved === 'fr') return saved;
  } catch {
    // ignore storage errors
  }
  return 'fr';
}

function parseHashLocation(): Partial<AppState> {
  const raw = window.location.hash.replace(/^#/, '');
  if (!raw) return {};

  const [pathPart, queryPart] = raw.split('?');
  const params = new URLSearchParams(queryPart || '');

  const validRoutes: PageRoute[] = [
    'accueil',
    'a-propos',
    'expertises',
    'projets',
    'detail-projet',
    'contact',
  ];

  const route = validRoutes.includes(pathPart as PageRoute)
    ? (pathPart as PageRoute)
    : 'accueil';

  const projetParam = params.get('projet');
  const projectKey: ProjectKey = projetParam === 'creche' ? 'creche' : 'hangar';
  const typeParam = (params.get('type') || '') as ExpertiseSlug | 'autre' | '';
  const anchorParam = params.get('section') || undefined;

  return { route, projectKey, contactType: typeParam, pendingAnchor: anchorParam };
}

export default function App() {
  const [lang, setLang] = useState<Language>(getInitialLanguage);
  const [state, setState] = useState<AppState>(() => {
    const parsed = parseHashLocation();
    return {
      route: parsed.route || 'accueil',
      projectKey: parsed.projectKey || 'hangar',
      contactType: parsed.contactType || '',
      pendingAnchor: parsed.pendingAnchor,
    };
  });

  useEffect(() => {
    const html = document.documentElement;
    html.lang = lang;
    html.dir = lang === 'ar' ? 'rtl' : 'ltr';
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // ignore storage errors
    }
  }, [lang]);

  useEffect(() => {
    const t = TRANSLATIONS[lang];
    document.title = t.pageTitles[state.route];
    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) {
      descMeta.setAttribute('content', t.metaDescription);
    }
  }, [lang, state.route]);

  useEffect(() => {
    const onHashChange = () => {
      const parsed = parseHashLocation();
      if (parsed.route) {
        setState((prev) => ({
          ...prev,
          route: parsed.route!,
          projectKey: parsed.projectKey || prev.projectKey,
          contactType: parsed.contactType ?? '',
          pendingAnchor: parsed.pendingAnchor,
        }));
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    if (state.pendingAnchor) {
      const targetId = state.pendingAnchor;
      const timer = window.setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
      return () => window.clearTimeout(timer);
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [state.route, state.projectKey, state.pendingAnchor]);

  const navigate: NavigateFn = (route, options) => {
    const nextProjectKey = options?.projet || state.projectKey;
    const nextType = route === 'contact' ? options?.type ?? '' : '';
    const nextAnchor = options?.anchor;

    const params = new URLSearchParams();
    if (route === 'detail-projet') {
      params.set('projet', nextProjectKey);
    }
    if (route === 'contact' && nextType) {
      params.set('type', nextType);
    }
    if (nextAnchor) {
      params.set('section', nextAnchor);
    }
    const qs = params.toString();
    const nextHash = `#${route}${qs ? `?${qs}` : ''}`;
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }

    setState({
      route,
      projectKey: nextProjectKey,
      contactType: nextType,
      pendingAnchor: nextAnchor,
    });
  };

  const handleSelectProject = (key: ProjectKey) => {
    const nextHash = `#detail-projet?projet=${key}`;
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
    setState((prev) => ({
      ...prev,
      route: 'detail-projet',
      projectKey: key,
      pendingAnchor: undefined,
    }));
  };

  return (
    <div id="top" className="min-h-screen flex flex-col bg-surface text-on-surface">
      <Header
        currentRoute={state.route}
        lang={lang}
        onChangeLang={setLang}
        onNavigate={navigate}
      />

      <main className="flex-1">
        {state.route === 'accueil' && (
          <HomePage lang={lang} onChangeLang={setLang} onNavigate={navigate} />
        )}
        {state.route === 'a-propos' && (
          <AboutPage lang={lang} onChangeLang={setLang} onNavigate={navigate} />
        )}
        {state.route === 'expertises' && (
          <ExpertisesPage lang={lang} onChangeLang={setLang} onNavigate={navigate} />
        )}
        {state.route === 'projets' && (
          <ProjectsPage lang={lang} onChangeLang={setLang} onNavigate={navigate} />
        )}
        {state.route === 'detail-projet' && (
          <ProjectDetailPage
            lang={lang}
            onChangeLang={setLang}
            projectKey={state.projectKey}
            onSelectProject={handleSelectProject}
            onNavigate={navigate}
          />
        )}
        {state.route === 'contact' && (
          <ContactPage
            lang={lang}
            onChangeLang={setLang}
            initialType={state.contactType}
          />
        )}
      </main>

      <Footer lang={lang} onChangeLang={setLang} onNavigate={navigate} />
    </div>
  );
}
