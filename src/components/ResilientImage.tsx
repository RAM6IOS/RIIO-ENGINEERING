import { useState } from 'react';
import { Building2 } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  variant?: 'photo' | 'logo';
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackLabel,
  variant = 'photo',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    if (variant === 'logo') {
      return (
        <div
          className={`flex items-center justify-center bg-charcoal text-inverse-on-surface border border-brand-red/40 font-headline font-extrabold tracking-tight ${className}`}
          aria-label={alt}
        >
          <span className="text-sm">R</span>
          <span className="text-sm text-brand-red">.</span>
        </div>
      );
    }

    return (
      <div
        className={`flex flex-col items-center justify-center gap-3 bg-charcoal text-inverse-on-surface tech-grid-dark p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Building2 className="w-8 h-8 text-brand-red shrink-0" aria-hidden="true" />
        <span className="font-mono text-mono-sm text-light-gray uppercase tracking-widest max-w-xs">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
