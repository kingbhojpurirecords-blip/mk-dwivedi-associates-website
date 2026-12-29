import { useState } from 'react';
import { Scale } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
}

export function SafeImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle = 'M.K. Dwivedi & Associates',
  loading = 'eager',
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#E5F4E9] via-white to-[#E5F0FC] text-[#163451] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="w-12 h-12 rounded-xl bg-white/90 border border-[#D7E8FA] flex items-center justify-center mb-3 shadow-xs">
          <Scale className="w-6 h-6 text-[#27864D]" aria-hidden="true" />
        </div>
        <p className="font-serif text-base font-semibold text-[#163451]">{fallbackTitle}</p>
        <p className="text-xs text-[#4A6785] mt-1 max-w-xs">{alt}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
