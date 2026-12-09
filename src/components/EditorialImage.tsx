import { useState } from 'react';
import { Globe } from 'lucide-react';

interface EditorialImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  priority?: boolean;
}

export function EditorialImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  priority = false,
}: EditorialImageProps) {
  const [failed, setFailed] = useState(!src);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#EFECE5] dark:bg-[#1A212C] text-[#4E5A6B] dark:text-[#98A4B5] p-6 text-center ${className}`}
      >
        <Globe className="w-8 h-8 mb-3 opacity-50 stroke-[1.5]" aria-hidden="true" />
        <span className="font-editorial text-sm font-medium max-w-[22ch] text-balance">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={priority ? 'eager' : 'lazy'}
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
