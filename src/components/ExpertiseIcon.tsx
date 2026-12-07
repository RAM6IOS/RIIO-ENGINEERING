import { ExpertiseSlug } from '../types';

interface ExpertiseIconProps {
  slug: ExpertiseSlug;
  className?: string;
}

export function ExpertiseIcon({ slug, className = 'w-12 h-12 text-on-surface' }: ExpertiseIconProps) {
  switch (slug) {
    case 'beton-arme':
      return (
        <svg className={className} viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <rect x="6" y="10" width="36" height="8" />
          <rect x="10" y="18" width="8" height="22" />
          <rect x="30" y="18" width="8" height="22" />
          <line x1="6" y1="40" x2="42" y2="40" stroke="#E10600" />
        </svg>
      );
    case 'charpente-metallique':
      return (
        <svg className={className} viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <polygon points="6,22 24,8 42,22" />
          <line x1="24" y1="8" x2="24" y2="22" stroke="#E10600" />
          <line x1="15" y1="15" x2="15" y2="22" />
          <line x1="33" y1="15" x2="33" y2="22" />
          <line x1="8" y1="22" x2="8" y2="40" />
          <line x1="40" y1="22" x2="40" y2="40" />
        </svg>
      );
    case 'geotechnique':
      return (
        <svg className={className} viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <line x1="6" y1="14" x2="42" y2="14" />
          <line x1="6" y1="24" x2="42" y2="24" strokeDasharray="4 3" />
          <line x1="6" y1="34" x2="42" y2="34" />
          <line x1="24" y1="6" x2="24" y2="42" stroke="#E10600" />
          <circle cx="24" cy="24" r="3" fill="#E10600" stroke="none" />
        </svg>
      );
    case 'expertise-technique':
      return (
        <svg className={className} viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <rect x="8" y="8" width="32" height="32" />
          <line x1="8" y1="24" x2="40" y2="24" />
          <line x1="24" y1="8" x2="24" y2="40" />
          <circle cx="24" cy="24" r="7" stroke="#E10600" />
        </svg>
      );
    case 'corps-etat-techniques':
      return (
        <svg className={className} viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <rect x="8" y="10" width="12" height="12" />
          <rect x="28" y="26" width="12" height="12" />
          <polyline points="20,16 34,16 34,26" stroke="#E10600" />
          <polyline points="14,22 14,32 28,32" />
        </svg>
      );
    case 'consulting':
      return (
        <svg className={className} viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <polygon points="24,6 40,15 40,33 24,42 8,33 8,15" />
          <line x1="24" y1="6" x2="24" y2="24" stroke="#E10600" />
          <line x1="24" y1="24" x2="40" y2="33" />
          <line x1="24" y1="24" x2="8" y2="33" />
        </svg>
      );
  }
}
