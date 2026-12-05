import React from 'react';

interface EditorialSignatureProps {
  variant?: 'first' | 'second';
  className?: string;
}

/**
 * Handwritten-style SVG signature placed beneath editorial serif quotes.
 */
export const EditorialSignature: React.FC<EditorialSignatureProps> = ({
  variant = 'first',
  className = '',
}) => {
  if (variant === 'second') {
    return (
      <svg
        viewBox="0 0 140 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`h-8 w-28 ${className}`}
        aria-hidden="true"
      >
        <path
          d="M8 31 C 18 14, 31 6, 33 17 C 35 28, 22 36, 26 26 C 30 16, 46 11, 51 22 C 55 31, 44 33, 55 24 C 66 15, 76 18, 79 25 C 81 30, 89 16, 97 22 C 104 27, 114 14, 130 21"
          stroke="url(#sigGrad2)"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M19 25 C 48 21, 88 20, 126 24"
          stroke="url(#sigGrad2)"
          strokeWidth="1.4"
          strokeLinecap="round"
          opacity="0.7"
        />
        <defs>
          <linearGradient id="sigGrad2" x1="8" y1="20" x2="130" y2="24" gradientUnits="userSpaceOnUse">
            <stop stopColor="#ff8a3d" />
            <stop offset="0.55" stopColor="#ff4d1a" />
            <stop offset="1" stopColor="#dc2626" />
          </linearGradient>
        </defs>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 130 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`h-8 w-24 ${className}`}
      aria-hidden="true"
    >
      <path
        d="M10 29 C 16 12, 29 7, 32 18 C 35 28, 20 35, 29 24 C 38 14, 49 18, 52 26 C 54 32, 65 13, 73 21 C 80 28, 86 15, 96 20 C 104 24, 112 16, 121 19"
        stroke="url(#sigGrad1)"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M14 23 C 42 29, 78 24, 116 17"
        stroke="url(#sigGrad1)"
        strokeWidth="1.3"
        strokeLinecap="round"
        opacity="0.75"
      />
      <defs>
        <linearGradient id="sigGrad1" x1="10" y1="20" x2="121" y2="20" gradientUnits="userSpaceOnUse">
          <stop stopColor="#ff9e44" />
          <stop offset="0.5" stopColor="#ff5722" />
          <stop offset="1" stopColor="#e11d48" />
        </linearGradient>
      </defs>
    </svg>
  );
};
