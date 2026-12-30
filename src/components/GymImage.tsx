import { useState } from 'react';
import { Dumbbell } from 'lucide-react';

interface GymImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
}

export function GymImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  loading = 'eager',
}: GymImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-surface-elevated via-charcoal to-deep-black text-muted-gray ${className}`}
      >
        <Dumbbell className="w-10 h-10 text-primary/70" aria-hidden="true" />
        <span className="font-label text-label-sm uppercase tracking-widest text-pure-white/80 px-4 text-center">
          {fallbackTitle ?? 'FITNESS 1ST GYM'}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
