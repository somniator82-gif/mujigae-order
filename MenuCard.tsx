import React, { useState } from 'react';
import { Utensils } from 'lucide-react';

interface ImageWithFallbackProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  className?: string;
  fallbackText?: string;
}

export const ImageWithFallback: React.FC<ImageWithFallbackProps> = ({
  src,
  alt,
  className = '',
  fallbackText = 'MUJIGAE',
  ...props
}) => {
  const [hasError, setHasError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  if (hasError || !src) {
    return (
      <div
        className={`bg-[#E8DEC8] text-[#8A5A3B] flex flex-col items-center justify-center p-4 select-none relative overflow-hidden ${className}`}
        aria-label={alt}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-[#F7F1E7]/40 to-[#8A5A3B]/10 pointer-events-none" />
        <Utensils className="w-8 h-8 text-[#8A5A3B]/70 mb-1 animate-pulse" />
        <span className="font-japanese text-sm font-bold tracking-widest text-[#214E3A]">
          MUJIGAE
        </span>
        <span className="text-[11px] text-[#8A5A3B]/80 font-medium mt-0.5">
          무지개 온천천카페거리점
        </span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#E8DEC8] ${className}`}>
      {isLoading && (
        <div className="absolute inset-0 bg-[#E8DEC8] animate-pulse flex items-center justify-center">
          <Utensils className="w-6 h-6 text-[#8A5A3B]/40" />
        </div>
      )}
      <img
        src={src}
        alt={alt}
        className={`w-full h-full object-cover transition-opacity duration-300 ${
          isLoading ? 'opacity-0' : 'opacity-100'
        }`}
        onLoad={() => setIsLoading(false)}
        onError={() => {
          setIsLoading(false);
          setHasError(true);
        }}
        {...props}
      />
    </div>
  );
};
