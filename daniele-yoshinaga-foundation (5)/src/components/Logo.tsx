import React from 'react';

const OFFICIAL_LOGO_URL = '/assets/aistudio/logo_26d20cfa.jpg';

interface LogoProps {
  className?: string;
  size?: number | string;
  iconOnly?: boolean;
  alt?: string;
}

export default function Logo({
  className = '',
  size = 200,
  alt = 'Breeze Daniele Yoshinaga Foundation'
}: LogoProps) {
  const imgSrc = OFFICIAL_LOGO_URL;
  const dimension = typeof size === 'number' ? `${size}px` : size;

  return (
    <div
      style={{ width: dimension, height: dimension }}
      className={`relative inline-flex items-center justify-center select-none overflow-hidden ${className}`}
    >
      <img
        src={imgSrc}
        alt={alt}
        referrerPolicy="no-referrer"
        className="w-full h-full object-contain rounded-2xl drop-shadow-sm transition-transform duration-300"
      />
    </div>
  );
}
