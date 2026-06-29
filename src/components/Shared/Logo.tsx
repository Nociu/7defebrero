import React from 'react';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const Logo: React.FC<LogoProps> = ({ className = '', size = 'md' }) => {
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-12 h-12',
  };

  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${sizeClasses[size]} shrink-0 smooth-transition ${className}`}
    >
      {/* Background circle in warm/soft green representing natural space */}
      <circle cx="50" cy="50" r="48" fill="#E8F5E9" />
      
      {/* Education: Left page of the open book */}
      <path
        d="M50 78 C35 78 24 71 18 74 V52 C24 49 35 56 50 56 Z"
        fill="#FFFFFF"
        stroke="#2E7D32"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      
      {/* Education: Right page of the open book */}
      <path
        d="M50 78 C65 78 76 71 82 74 V52 C76 49 65 56 50 56 Z"
        fill="#FFFFFF"
        stroke="#2E7D32"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      
      {/* Center line of the book */}
      <path
        d="M50 56 V78"
        stroke="#2E7D32"
        strokeWidth="4"
        strokeLinecap="round"
      />

      {/* Nature & Children: Sprout stem growing out of the book pages */}
      <path
        d="M50 56 V40"
        stroke="#2E7D32"
        strokeWidth="6"
        strokeLinecap="round"
      />

      {/* Center Child Sprout (Forest Green) */}
      {/* Arms */}
      <path
        d="M42 30 C45 24 55 24 58 30"
        stroke="#2E7D32"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      {/* Body / Stem extension */}
      <path
        d="M50 40 V28"
        stroke="#2E7D32"
        strokeWidth="5.5"
        strokeLinecap="round"
      />
      {/* Head */}
      <circle cx="50" cy="20" r="6.5" fill="#2E7D32" />

      {/* Left Child Sprout (Grass Green) */}
      {/* Arms */}
      <path
        d="M26 35 C29 30 37 30 40 35"
        stroke="#4CAF50"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      {/* Body curve */}
      <path
        d="M50 52 C41 52 34 44 34 37"
        stroke="#4CAF50"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      {/* Head */}
      <circle cx="34" cy="29" r="5" fill="#4CAF50" />

      {/* Right Child Sprout (Grass Green) */}
      {/* Arms */}
      <path
        d="M60 35 C63 30 71 30 74 35"
        stroke="#4CAF50"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      {/* Body curve */}
      <path
        d="M50 52 C59 52 66 44 66 37"
        stroke="#4CAF50"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      {/* Head */}
      <circle cx="66" cy="29" r="5" fill="#4CAF50" />
    </svg>
  );
};

export default Logo;