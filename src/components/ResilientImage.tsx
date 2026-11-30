import { useState } from 'react';
import { Warehouse } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function ResilientImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle = 'SAP S/4HANA Environment',
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className="w-full h-full bg-gradient-to-br from-inverse-surface via-primary to-tertiary flex flex-col items-center justify-center gap-2 p-4 text-on-primary"
        role="img"
        aria-label={alt}
      >
        <Warehouse className="w-8 h-8 text-tertiary-fixed" />
        <span className="text-xs font-semibold tracking-wide text-center">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      className={className}
      onError={() => setFailed(true)}
    />
  );
}
