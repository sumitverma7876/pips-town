import React from 'react';
import { BuddyId } from '../types/app';

interface BuddyArtProps {
  buddy: BuddyId;
  size?: number;
  className?: string;
}

export const BuddyArt: React.FC<BuddyArtProps> = ({ buddy, size = 48, className = '' }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {buddy === 'tiger' && (
        <g>
          <circle cx="16" cy="18" r="8" fill="#E67E22" />
          <circle cx="16" cy="18" r="4" fill="#FAD7A0" />
          <circle cx="48" cy="18" r="8" fill="#E67E22" />
          <circle cx="48" cy="18" r="4" fill="#FAD7A0" />
          <circle cx="32" cy="34" r="20" fill="#F39C12" />
          <ellipse cx="32" cy="40" rx="11" ry="8" fill="#FEF5E7" />
          <path d="M28 15 L32 23 L36 15" stroke="#2C3E50" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M14 31 L21 33" stroke="#2C3E50" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M50 31 L43 33" stroke="#2C3E50" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="25" cy="31" r="2.6" fill="#1F2937" />
          <circle cx="39" cy="31" r="2.6" fill="#1F2937" />
          <polygon points="32,36 29,39 35,39" fill="#D35400" />
          <path d="M28 42 Q32 45 36 42" stroke="#1F2937" strokeWidth="2" strokeLinecap="round" />
        </g>
      )}
      {buddy === 'elephant' && (
        <g>
          <ellipse cx="14" cy="32" rx="10" ry="14" fill="#7F8C8D" />
          <ellipse cx="14" cy="32" rx="6" ry="9" fill="#F5B7B1" />
          <ellipse cx="50" cy="32" rx="10" ry="14" fill="#7F8C8D" />
          <ellipse cx="50" cy="32" rx="6" ry="9" fill="#F5B7B1" />
          <circle cx="32" cy="31" r="18" fill="#95A5A6" />
          <path d="M29 36 Q29 52 38 51 Q41 50 40 46" stroke="#7F8C8D" strokeWidth="7" strokeLinecap="round" fill="none" />
          <circle cx="25" cy="27" r="2.6" fill="#1F2937" />
          <circle cx="39" cy="27" r="2.6" fill="#1F2937" />
        </g>
      )}
      {buddy === 'peacock' && (
        <g>
          <path d="M10 38 Q12 14 32 14 Q52 14 54 38 Z" fill="#16A085" />
          <circle cx="18" cy="26" r="3.5" fill="#F4D03F" />
          <circle cx="32" cy="20" r="3.5" fill="#F4D03F" />
          <circle cx="46" cy="26" r="3.5" fill="#F4D03F" />
          <circle cx="32" cy="38" r="15" fill="#2980B9" />
          <path d="M30 23 L28 17 M34 23 L36 17" stroke="#1F618D" strokeWidth="2" strokeLinecap="round" />
          <circle cx="26" cy="35" r="2.5" fill="#1F2937" />
          <circle cx="38" cy="35" r="2.5" fill="#1F2937" />
          <polygon points="32,38 28,43 36,43" fill="#F39C12" />
        </g>
      )}
      {buddy === 'monkey' && (
        <g>
          <circle cx="13" cy="32" r="8" fill="#8D5524" />
          <circle cx="13" cy="32" r="4.5" fill="#F1C27D" />
          <circle cx="51" cy="32" r="8" fill="#8D5524" />
          <circle cx="51" cy="32" r="4.5" fill="#F1C27D" />
          <circle cx="32" cy="33" r="18" fill="#8D5524" />
          <ellipse cx="32" cy="39" rx="13" ry="10" fill="#F1C27D" />
          <circle cx="26" cy="29" r="2.5" fill="#1F2937" />
          <circle cx="38" cy="29" r="2.5" fill="#1F2937" />
          <path d="M27 40 Q32 45 37 40" stroke="#5C3317" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      )}
      {buddy === 'turtle' && (
        <g>
          <ellipse cx="32" cy="38" rx="20" ry="14" fill="#27AE60" />
          <path d="M16 38 Q32 24 48 38" stroke="#1E8449" strokeWidth="2.5" fill="none" />
          <circle cx="32" cy="22" r="11" fill="#58D68D" />
          <circle cx="28" cy="20" r="2.3" fill="#1F2937" />
          <circle cx="36" cy="20" r="2.3" fill="#1F2937" />
          <path d="M29 25 Q32 27 35 25" stroke="#145A32" strokeWidth="2" strokeLinecap="round" />
        </g>
      )}
      {buddy === 'fox' && (
        <g>
          <polygon points="14,12 25,24 12,30" fill="#D35400" />
          <polygon points="50,12 39,24 52,30" fill="#D35400" />
          <circle cx="32" cy="35" r="18" fill="#E67E22" />
          <path d="M16 38 Q32 52 48 38 Q32 44 16 38 Z" fill="#FEF5E7" />
          <circle cx="26" cy="32" r="2.5" fill="#1F2937" />
          <circle cx="38" cy="32" r="2.5" fill="#1F2937" />
          <circle cx="32" cy="40" r="3" fill="#1F2937" />
        </g>
      )}
    </svg>
  );
};
