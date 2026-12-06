import React from 'react';

interface BrandLogoProps {
  size?: 'sm' | 'md';
}

const BrandLogo: React.FC<BrandLogoProps> = ({ size = 'md' }) => {
  const iconSize =
    size === 'sm' ? 'w-[40px] h-[40px]' : 'w-9 h-9 md:w-[46px] md:h-[46px]';
  const textSize =
    size === 'sm' ? 'text-[18px]' : 'text-[18px] md:text-[21px]';

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${iconSize} shrink-0`}
        aria-hidden="true"
      >
        <circle cx="32" cy="32" r="32" fill="#fd853a" />
        <g fill="#ffffff">
          <rect x="12" y="18" width="5.2" height="28" rx="2.4" />
          <path d="M17.2 32L28.6 19.2C29.5 18.2 31.1 18.2 32 19.2C32.8 20.1 32.8 21.5 31.9 22.4L23.3 32L31.9 41.6C32.8 42.5 32.8 43.9 32 44.8C31.1 45.8 29.5 45.8 28.6 44.8L17.2 32Z" />
          <path d="M51.4 24.4C49.6 20.4 45.9 18 41.6 18C35.2 18 31 22.8 31 32C31 41.2 35.2 46 41.6 46C46 46 49.7 43.6 51.4 39.4C51.9 38.1 51 36.7 49.6 36.7C48.6 36.7 47.8 37.3 47.3 38.2C46.1 40.3 44.1 41.3 41.8 41.3C38 41.3 36 38.2 36 32C36 25.8 38 22.7 41.8 22.7C44.1 22.7 46.1 23.7 47.3 25.7C47.8 26.6 48.6 27.1 49.6 27.1C51 27.1 51.9 25.7 51.4 24.4Z" />
        </g>
      </svg>
      <span className={`${textSize} font-bold tracking-[0.06em] text-white`}>
        KRISH
      </span>
    </span>
  );
};

export default BrandLogo;
