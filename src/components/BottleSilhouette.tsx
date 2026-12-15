import React from 'react';
import { Fragrance } from '../data/fragrances';

interface BottleSilhouetteProps {
  fragrance: Fragrance;
  size?: 'sm' | 'md' | 'lg';
  isDark?: boolean;
  className?: string;
}

export const BottleSilhouette: React.FC<BottleSilhouetteProps> = ({
  fragrance,
  size = 'md',
  isDark = false,
  className = '',
}) => {
  const dimensions = {
    sm: 'w-[116px] h-[155px] sm:w-[140px] sm:h-[195px]',
    md: 'w-[195px] h-[260px]',
    lg: 'w-[250px] h-[335px]',
  }[size];

  return (
    <div
      className={`relative flex items-center justify-center select-none ${dimensions} ${className}`}
    >
      <img
        src={`/perfumes/${fragrance.id}.webp`}
        alt={`${fragrance.fullName} — ONE OUDH`}
        loading="lazy"
        decoding="async"
        draggable={false}
        className={`w-full h-full object-contain transition-transform duration-500 ${
          isDark
            ? 'drop-shadow-[0_20px_34px_rgba(0,0,0,0.68)]'
            : 'drop-shadow-[0_18px_28px_rgba(20,51,42,0.2)]'
        }`}
      />
    </div>
  );
};
