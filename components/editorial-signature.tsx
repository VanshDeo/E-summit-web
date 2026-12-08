import React from 'react';

interface EditorialSignatureProps {
  variant?: 'first' | 'second';
  className?: string;
}

/**
 * Handwritten-style SVG signature placed beneath editorial serif quotes,
 * rendered in Petronas Green (#00D2BE).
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
          stroke="#00D2BE"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M19 25 C 48 21, 88 20, 126 24"
          stroke="#00D2BE"
          strokeWidth="1.3"
          strokeLinecap="round"
          opacity="0.65"
        />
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
        stroke="#00D2BE"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M14 23 C 42 29, 78 24, 116 17"
        stroke="#00D2BE"
        strokeWidth="1.25"
        strokeLinecap="round"
        opacity="0.65"
      />
    </svg>
  );
};
