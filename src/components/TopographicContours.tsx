import React from 'react';

interface TopographicContoursProps {
  variant?: 'dark' | 'light';
  className?: string;
}

/**
 * Multi-layered organic topographic contour lines rendered in warm orange & red tones.
 * Mirrors the sweeping background linework seen across the horizontal editorial canvas.
 */
export const TopographicContours: React.FC<TopographicContoursProps> = ({
  variant = 'dark',
  className = '',
}) => {
  const primaryStroke = variant === 'dark' ? 'rgba(255, 115, 56, 0.16)' : 'rgba(234, 88, 12, 0.13)';
  const secondaryStroke = variant === 'dark' ? 'rgba(220, 38, 38, 0.14)' : 'rgba(220, 38, 38, 0.10)';
  const accentStroke = variant === 'dark' ? 'rgba(255, 179, 128, 0.10)' : 'rgba(180, 60, 20, 0.08)';

  return (
    <svg
      viewBox="0 0 3400 900"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="none"
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      {/* Sweeping contour cluster 1 (left) */}
      <path
        d="M-80 210 C 180 120, 340 420, 620 340 C 890 260, 960 40, 1280 95 C 1580 145, 1690 480, 2040 420 C 2390 360, 2520 80, 2890 150 C 3140 198, 3290 310, 3480 240"
        stroke={primaryStroke}
        strokeWidth="1.5"
      />
      <path
        d="M-60 320 C 220 230, 410 540, 710 450 C 980 370, 1080 140, 1410 195 C 1710 245, 1820 590, 2170 520 C 2520 450, 2650 180, 3020 260 C 3240 308, 3360 410, 3500 350"
        stroke={secondaryStroke}
        strokeWidth="1.35"
      />
      <path
        d="M-40 680 C 240 590, 460 820, 790 730 C 1110 640, 1240 460, 1590 540 C 1920 615, 2040 830, 2410 740 C 2760 655, 2910 470, 3260 560 C 3360 585, 3440 610, 3510 590"
        stroke={primaryStroke}
        strokeWidth="1.4"
      />

      {/* Closed organic contour loops */}
      <path
        d="M 480 180 C 610 110, 810 140, 860 250 C 910 360, 780 510, 620 500 C 460 490, 350 250, 480 180 Z"
        stroke={accentStroke}
        strokeWidth="1.25"
      />
      <path
        d="M 525 225 C 625 170, 765 190, 800 270 C 835 350, 740 455, 625 450 C 510 445, 425 280, 525 225 Z"
        stroke={secondaryStroke}
        strokeWidth="1.15"
      />

      <path
        d="M 1490 290 C 1660 200, 1940 240, 2010 390 C 2080 540, 1910 710, 1700 695 C 1490 680, 1320 380, 1490 290 Z"
        stroke={primaryStroke}
        strokeWidth="1.3"
      />
      <path
        d="M 1560 350 C 1690 285, 1890 315, 1940 420 C 1990 525, 1865 645, 1715 635 C 1565 625, 1430 415, 1560 350 Z"
        stroke={accentStroke}
        strokeWidth="1.1"
      />

      <path
        d="M 2480 120 C 2660 45, 2940 90, 3010 230 C 3080 370, 2920 530, 2710 510 C 2500 490, 2300 195, 2480 120 Z"
        stroke={secondaryStroke}
        strokeWidth="1.25"
      />
      <path
        d="M 2550 185 C 2685 130, 2890 165, 2940 265 C 2990 365, 2875 470, 2720 455 C 2565 440, 2415 240, 2550 185 Z"
        stroke={accentStroke}
        strokeWidth="1.1"
      />

      {/* Lower subtle ridge lines */}
      <path
        d="M 120 820 C 420 710, 680 880, 1020 790 C 1340 705, 1510 580, 1880 650 C 2210 715, 2430 870, 2810 770 C 3060 705, 3260 660, 3460 710"
        stroke={accentStroke}
        strokeWidth="1.2"
      />
    </svg>
  );
};
