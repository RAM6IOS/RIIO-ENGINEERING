import { Languages } from 'lucide-react';
import { Language } from '../types';

interface LanguageSwitcherProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  variant?: 'light' | 'dark';
}

export function LanguageSwitcher({
  lang,
  onChangeLang,
  variant = 'light',
}: LanguageSwitcherProps) {
  const isDark = variant === 'dark';

  return (
    <div
      className={`inline-flex items-center gap-1 p-1 rounded-sm border shrink-0 ${
        isDark
          ? 'bg-dark-graphite border-outline/40 text-inverse-on-surface'
          : 'bg-surface border-outline-variant text-on-surface'
      }`}
      role="group"
      aria-label={lang === 'ar' ? 'اختيار اللغة' : 'Choix de la langue'}
    >
      <Languages
        className={`w-3.5 h-3.5 mx-1.5 shrink-0 ${
          isDark ? 'text-light-gray' : 'text-on-surface-variant'
        }`}
        aria-hidden="true"
      />
      <button
        type="button"
        onClick={() => onChangeLang('fr')}
        aria-pressed={lang === 'fr'}
        className={`px-2.5 py-1 text-mono-sm font-mono rounded-sm transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 ${
          lang === 'fr'
            ? 'bg-brand-red text-on-primary'
            : isDark
              ? 'text-light-gray hover:text-inverse-on-surface'
              : 'text-on-surface-variant hover:text-on-surface'
        }`}
      >
        FR
      </button>
      <button
        type="button"
        onClick={() => onChangeLang('ar')}
        aria-pressed={lang === 'ar'}
        className={`px-2.5 py-1 text-mono-sm font-label rounded-sm transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 ${
          lang === 'ar'
            ? 'bg-brand-red text-on-primary'
            : isDark
              ? 'text-light-gray hover:text-inverse-on-surface'
              : 'text-on-surface-variant hover:text-on-surface'
        }`}
      >
        العربية
      </button>
    </div>
  );
}
