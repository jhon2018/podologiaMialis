import React, { useState } from 'react';

interface BrandEmblemProps {
  className?: string;
}

/**
 * Clean vector emblem inspired by Podología Mialis signage (two footprints, mint & lavender leaves, clinical accent).
 */
export const BrandEmblem: React.FC<BrandEmblemProps> = ({ className = 'w-9 h-9' }) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <rect width="64" height="64" rx="16" fill="url(#mialisBrandBg)" />
    {/* Soft lavender accent leaf */}
    <path
      d="M11 45C11 39 17 37 23 41C21 47 15 49 11 45Z"
      fill="#B5A1D0"
      stroke="#252669"
      strokeWidth="2.2"
      strokeLinejoin="round"
    />
    {/* Left footprint */}
    <path
      d="M21.5 23.5C17 24.5 15.5 31 18 37.5C20 42.5 22 46.5 26 46.5C29.5 46.5 31 43 30 38C29 33 27 22.5 21.5 23.5Z"
      fill="#EEF9F7"
      stroke="#252669"
      strokeWidth="2.2"
    />
    <circle cx="24" cy="19.2" r="2.3" fill="#EEF9F7" stroke="#252669" strokeWidth="1.9" />
    <circle cx="19.5" cy="20.5" r="1.7" fill="#EEF9F7" stroke="#252669" strokeWidth="1.7" />
    <circle cx="16.2" cy="22.8" r="1.4" fill="#EEF9F7" stroke="#252669" strokeWidth="1.6" />
    {/* Right footprint */}
    <path
      d="M40.5 22C35.5 21.5 33.5 31 33 36.5C32.5 41.5 34.5 45 38 45C42 45 44.5 41 46 36C48 29.5 45.5 22.5 40.5 22Z"
      fill="#EEF9F7"
      stroke="#252669"
      strokeWidth="2.2"
    />
    <circle cx="37.8" cy="17.8" r="2.3" fill="#EEF9F7" stroke="#252669" strokeWidth="1.9" />
    <circle cx="42.5" cy="18.8" r="1.7" fill="#EEF9F7" stroke="#252669" strokeWidth="1.7" />
    <circle cx="46" cy="21" r="1.4" fill="#EEF9F7" stroke="#252669" strokeWidth="1.6" />
    {/* Central fresh mint leaves */}
    <path
      d="M31.5 38C26 37.5 24 33.5 25.5 30.5C29 30.5 32 33 32.5 37.5"
      fill="#2EA89A"
      stroke="#252669"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <path
      d="M32 37.5C32.5 31.5 37.5 28.5 42.5 29.5C42 35 37.5 38.5 32 37.5Z"
      fill="#3BC0B0"
      stroke="#252669"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    {/* Clinical instrument accent */}
    <path
      d="M46 49L55 36.5"
      stroke="#252669"
      strokeWidth="2.6"
      strokeLinecap="round"
    />
    <path
      d="M53.5 38.5L56.5 34C57.5 35.5 57.2 37.8 55.2 39.2L53.5 38.5Z"
      fill="#ECF8F6"
      stroke="#252669"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    <defs>
      <linearGradient id="mialisBrandBg" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
        <stop stopColor="#D7F3EF" />
        <stop offset="1" stopColor="#EAE3F6" />
      </linearGradient>
    </defs>
  </svg>
);

interface ClinicImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

/**
 * Resilient image component with graceful branded fallback container (Zero-Broken-Image Policy).
 */
export const ClinicImage: React.FC<ClinicImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle = 'Podología Mialis',
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#ECF8F6] via-[#FAFBFD] to-[#F4F1FA] text-[#252669] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <BrandEmblem className="w-12 h-12 mb-3" />
        <span className="font-display text-base font-medium">{fallbackTitle}</span>
        <span className="text-xs text-[#55597A] mt-1">Santa Anita, Lima</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};
