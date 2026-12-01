import React, { useState } from 'react';
import { UtensilsCrossed } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle,
}) => {
  const [failed, setFailed] = useState(false);
  // Older Firestore records store root-relative Vite asset paths. On a GitHub Pages
  // project site those paths must include the repository base URL.
  const resolvedSrc = src?.startsWith('/src/assets/')
    ? `${import.meta.env.BASE_URL}${src.slice(1)}`
    : src;

  if (failed || !resolvedSrc) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#2A1118] via-[#3B1822] to-[#1B1114] text-[#FAF6F0] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <UtensilsCrossed className="w-8 h-8 text-[#D49B4B] mb-2" strokeWidth={1.35} />
        <span className="font-serif text-lg tracking-wide text-[#FAF6F0]/90">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={resolvedSrc}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};
