import React from 'react';

interface ObjectArtProps {
  artId: string;
  size?: number;
  className?: string;
  stickerRim?: boolean;
}

const WEBP_ICON_MAP: Record<string, string> = {
  mango: 'mango',
  kirana: 'kirana-shop',
  gullak: 'gullak',
  sharbat: 'lemon-sharbat',
  kite: 'kite',
  balloon: 'balloon',
  treasure: 'treasure-trunk',
  book: 'storybook',
  milk: 'milk',
  toy: 'teddy-bear',
  icecream: 'ice-cream',
  pencil: 'pencil',
  apple: 'apple',
  star: 'star',
  'coin-1': 'coin-1',
  'coin-5': 'coin-5',
};

export const ObjectArt: React.FC<ObjectArtProps> = ({
  artId,
  size = 48,
  className = '',
  stickerRim = false,
}) => {
  const rimStyle: React.CSSProperties = stickerRim
    ? {
        filter: 'drop-shadow(0 0 2px #fff) drop-shadow(0 2px 3px rgba(31, 41, 55, 0.18))',
      }
    : {};

  const webpName = WEBP_ICON_MAP[artId];
  if (webpName) {
    return (
      <img
        src={`/assets/icons/${webpName}-256.webp`}
        alt=""
        width={size}
        height={size}
        className={className}
        style={{
          objectFit: 'contain',
          display: 'block',
          ...rimStyle,
        }}
        aria-hidden="true"
      />
    );
  }

  // Coins
  if (artId.startsWith('coin-')) {
    const denom = artId.replace('coin-', '');
    const isGold = denom === '5' || denom === '10';
    const fill = isGold ? '#F5C451' : '#D5D8DC';
    const edge = isGold ? '#B7841E' : '#7F8C8D';
    const ink = isGold ? '#5D3E08' : '#2C3E50';
    return (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={className} style={rimStyle} aria-hidden="true">
        <circle cx="32" cy="34" r="24" fill={edge} />
        <circle cx="32" cy="30" r="24" fill={fill} />
        <circle cx="32" cy="30" r="19" stroke={edge} strokeWidth="2" strokeDasharray="3 2" />
        <text x="32" y="36" textAnchor="middle" fill={ink} fontSize="18" fontWeight="800" fontFamily="var(--font-kid)">
          ₹{denom}
        </text>
      </svg>
    );
  }

  // Notes
  if (artId.startsWith('note-')) {
    const denom = artId.replace('note-', '');
    const bg = denom === '10' ? '#E8C59E' : denom === '20' ? '#C6E38B' : '#9FD8E6';
    const ink = denom === '10' ? '#5E3B18' : denom === '20' ? '#365414' : '#164A5B';
    return (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={className} style={rimStyle} aria-hidden="true">
        <rect x="6" y="18" width="52" height="30" rx="5" fill={ink} opacity="0.25" />
        <rect x="6" y="15" width="52" height="30" rx="5" fill={bg} stroke={ink} strokeWidth="2.5" />
        <rect x="11" y="20" width="42" height="20" rx="3" stroke={ink} strokeWidth="1.5" strokeDasharray="2 2" opacity="0.5" />
        <text x="32" y="36" textAnchor="middle" fill={ink} fontSize="16" fontWeight="800" fontFamily="var(--font-kid)">
          ₹{denom}
        </text>
      </svg>
    );
  }

  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={className} style={rimStyle} aria-hidden="true">
      {artId === 'mango' && (
        <g>
          <path d="M36 10 Q42 8 44 14 Q38 18 36 10 Z" fill="#27AE60" />
          <path d="M32 14 C46 14 52 28 46 42 C41 53 26 56 18 48 C11 41 14 26 22 18 C26 15 29 14 32 14 Z" fill="#F39C12" />
          <ellipse cx="26" cy="25" rx="5" ry="3" transform="rotate(-30 26 25)" fill="#F9E79F" opacity="0.7" />
        </g>
      )}
      {artId === 'kirana' && (
        <g>
          <rect x="10" y="24" width="44" height="30" rx="3" fill="#FDF2E9" stroke="#2C3E50" strokeWidth="2.5" />
          <path d="M6 24 L12 12 L52 12 L58 24 Z" fill="#E74C3C" />
          <path d="M16 12 L14 24 M26 12 L25 24 M38 12 L39 24 M48 12 L50 24" stroke="#FDF2E9" strokeWidth="3" />
          <rect x="16" y="32" width="14" height="12" rx="2" fill="#AED6F1" stroke="#2C3E50" strokeWidth="2" />
          <rect x="35" y="32" width="13" height="22" rx="2" fill="#D35400" stroke="#2C3E50" strokeWidth="2" />
        </g>
      )}
      {artId === 'gullak' && (
        <g>
          <ellipse cx="32" cy="36" rx="20" ry="16" fill="#E67E22" />
          <ellipse cx="32" cy="34" rx="18" ry="14" fill="#F39C12" />
          <rect x="25" y="21" width="14" height="3.5" rx="1.5" fill="#5D3E08" />
          <circle cx="22" cy="50" r="3.5" fill="#D35400" />
          <circle cx="42" cy="50" r="3.5" fill="#D35400" />
          <circle cx="32" cy="15" r="5" fill="#F5C451" stroke="#B7841E" strokeWidth="1.5" />
        </g>
      )}
      {artId === 'sharbat' && (
        <g>
          <polygon points="20,18 44,18 40,54 24,54" fill="#EC407A" stroke="#880E4F" strokeWidth="2.5" />
          <polygon points="21,22 43,22 41,30 23,30" fill="#F48FB1" opacity="0.6" />
          <line x1="36" y1="8" x2="32" y2="26" stroke="#27AE60" strokeWidth="3" strokeLinecap="round" />
          <circle cx="24" cy="18" r="5" fill="#F4D03F" stroke="#B7950B" strokeWidth="1.5" />
        </g>
      )}
      {artId === 'kite' && (
        <g>
          <polygon points="32,8 52,28 32,48 12,28" fill="#E74C3C" stroke="#2C3E50" strokeWidth="2.5" />
          <polygon points="32,8 52,28 32,28" fill="#F39C12" />
          <line x1="32" y1="8" x2="32" y2="48" stroke="#2C3E50" strokeWidth="1.8" />
          <line x1="12" y1="28" x2="52" y2="28" stroke="#2C3E50" strokeWidth="1.8" />
          <path d="M32 48 Q26 55 34 58" stroke="#2C3E50" strokeWidth="2" fill="none" />
        </g>
      )}
      {artId === 'balloon' && (
        <g>
          <ellipse cx="32" cy="26" rx="16" ry="20" fill="#3498DB" />
          <ellipse cx="26" cy="18" rx="4" ry="7" transform="rotate(-20 26 18)" fill="#85C1E9" />
          <path d="M32 46 Q29 53 34 58" stroke="#2C3E50" strokeWidth="2" fill="none" />
        </g>
      )}
      {artId === 'treasure' && (
        <g>
          <rect x="10" y="26" width="44" height="26" rx="4" fill="#8D5524" stroke="#4A2C11" strokeWidth="2.5" />
          <path d="M10 26 C10 14 54 14 54 26 Z" fill="#A0522D" stroke="#4A2C11" strokeWidth="2.5" />
          <rect x="10" y="25" width="44" height="5" fill="#F5C451" stroke="#4A2C11" strokeWidth="1.5" />
          <rect x="28" y="24" width="8" height="10" rx="2" fill="#F5C451" stroke="#4A2C11" strokeWidth="2" />
        </g>
      )}
      {artId === 'book' && (
        <g>
          <rect x="14" y="12" width="36" height="42" rx="4" fill="#2980B9" stroke="#1B4F72" strokeWidth="2.5" />
          <rect x="18" y="16" width="28" height="34" rx="2" fill="#FDFEFE" />
          <line x1="22" y1="24" x2="40" y2="24" stroke="#85C1E9" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="22" y1="31" x2="36" y2="31" stroke="#85C1E9" strokeWidth="2.5" strokeLinecap="round" />
        </g>
      )}
      {artId === 'milk' && (
        <g>
          <rect x="20" y="20" width="24" height="34" rx="3" fill="#FDFEFE" stroke="#2C3E50" strokeWidth="2.5" />
          <polygon points="20,20 32,10 44,20" fill="#AED6F1" stroke="#2C3E50" strokeWidth="2.5" />
          <rect x="20" y="30" width="24" height="12" fill="#3498DB" opacity="0.25" />
        </g>
      )}
      {artId === 'toy' && (
        <g>
          <rect x="14" y="28" width="36" height="16" rx="6" fill="#E74C3C" stroke="#922B21" strokeWidth="2.5" />
          <rect x="20" y="18" width="20" height="12" rx="4" fill="#FADBD8" stroke="#922B21" strokeWidth="2" />
          <circle cx="22" cy="46" r="6" fill="#2C3E50" />
          <circle cx="42" cy="46" r="6" fill="#2C3E50" />
        </g>
      )}
      {artId === 'icecream' && (
        <g>
          <polygon points="22,30 42,30 32,56" fill="#E59866" stroke="#873600" strokeWidth="2" />
          <circle cx="32" cy="24" r="12" fill="#F48FB1" stroke="#AD1457" strokeWidth="2" />
          <circle cx="32" cy="12" r="4" fill="#E74C3C" />
        </g>
      )}
      {artId === 'pencil' && (
        <g>
          <polygon points="18,46 22,36 42,16 48,22 28,42" fill="#F4D03F" stroke="#7D6608" strokeWidth="2" />
          <polygon points="18,46 22,36 28,42" fill="#FAD7A0" stroke="#7D6608" strokeWidth="1.5" />
          <circle cx="19" cy="45" r="2" fill="#2C3E50" />
        </g>
      )}
      {artId === 'apple' && (
        <g>
          <path d="M32 14 Q36 8 40 12 Q35 16 32 14 Z" fill="#27AE60" />
          <circle cx="32" cy="34" r="18" fill="#E74C3C" />
          <ellipse cx="26" cy="26" rx="4" ry="6" transform="rotate(-20 26 26)" fill="#F5B7B1" opacity="0.6" />
        </g>
      )}
      {artId === 'star' && (
        <polygon
          points="32,8 39,23 55,25 43,37 46,53 32,45 18,53 21,37 9,25 25,23"
          fill="#F5C451"
          stroke="#B7841E"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
      )}
      {artId === 'tea' && (
        <g>
          <path d="M18 26 L42 26 L38 48 L22 48 Z" fill="#D35400" stroke="#5D3E08" strokeWidth="2.5" />
          <path d="M42 30 Q50 30 50 36 Q50 42 40 42" stroke="#5D3E08" strokeWidth="2.5" fill="none" />
          <path d="M25 18 Q27 12 24 8 M33 18 Q35 12 32 8" stroke="#95A5A6" strokeWidth="2" strokeLinecap="round" />
        </g>
      )}
      {artId === 'peacock' && (
        <g>
          <path d="M10 38 Q12 14 32 12 Q52 14 54 38 Z" fill="#2E8B57" stroke="#1E5B3A" strokeWidth="2" />
          <circle cx="19" cy="28" r="4" fill="#F5C451" />
          <circle cx="19" cy="28" r="2" fill="#1F4E8C" />
          <circle cx="32" cy="20" r="4" fill="#F5C451" />
          <circle cx="32" cy="20" r="2" fill="#1F4E8C" />
          <circle cx="45" cy="28" r="4" fill="#F5C451" />
          <circle cx="45" cy="28" r="2" fill="#1F4E8C" />
          <ellipse cx="32" cy="43" rx="9" ry="11" fill="#1F618D" stroke="#154360" strokeWidth="2" />
          <circle cx="32" cy="29" r="6" fill="#2471A3" stroke="#154360" strokeWidth="2" />
          <polygon points="36,28 42,30 36,32" fill="#F39C12" />
          <circle cx="33" cy="28" r="1.3" fill="#FDFEFE" />
        </g>
      )}
      {artId === 'tree' && (
        <g>
          <rect x="27" y="34" width="10" height="22" rx="3" fill="#8D5524" stroke="#5D3A1A" strokeWidth="2" />
          <circle cx="32" cy="22" r="14" fill="#2E8B57" stroke="#1E5B3A" strokeWidth="2" />
          <circle cx="21" cy="29" r="10" fill="#3CB371" stroke="#1E5B3A" strokeWidth="2" />
          <circle cx="43" cy="29" r="10" fill="#3CB371" stroke="#1E5B3A" strokeWidth="2" />
        </g>
      )}
      {artId === 'rain' && (
        <g>
          <path d="M18 34 H46 A9 9 0 0 0 44 16 A12 12 0 0 0 21 15 A9 9 0 0 0 18 34 Z" fill="#AED6F1" stroke="#2E86C1" strokeWidth="2.5" strokeLinejoin="round" />
          <line x1="22" y1="41" x2="19" y2="50" stroke="#2E86C1" strokeWidth="3" strokeLinecap="round" />
          <line x1="32" y1="43" x2="29" y2="52" stroke="#2E86C1" strokeWidth="3" strokeLinecap="round" />
          <line x1="42" y1="41" x2="39" y2="50" stroke="#2E86C1" strokeWidth="3" strokeLinecap="round" />
        </g>
      )}
      {artId === 'solar-system' && (
        <g>
          <circle cx="32" cy="32" r="22" fill="none" stroke="#85929E" strokeWidth="1.5" strokeDasharray="3 3" />
          <circle cx="32" cy="32" r="14" fill="none" stroke="#85929E" strokeWidth="1.5" strokeDasharray="3 3" />
          <circle cx="32" cy="32" r="8" fill="#F5B041" stroke="#D35400" strokeWidth="2" />
          <circle cx="45" cy="26" r="4" fill="#3498DB" stroke="#1B4F72" strokeWidth="1.5" />
          <circle cx="15" cy="44" r="4.5" fill="#E67E22" stroke="#873600" strokeWidth="1.5" />
          <ellipse cx="15" cy="44" rx="8" ry="2.2" transform="rotate(-20 15 44)" fill="none" stroke="#F4D03F" strokeWidth="1.5" />
        </g>
      )}
      {artId === 'tiffin' && (
        <g>
          <path d="M22 18 V12 A10 10 0 0 1 42 12 V18" fill="none" stroke="#5D6D7E" strokeWidth="2.5" />
          <rect x="19" y="18" width="26" height="11" rx="3" fill="#E5E8E8" stroke="#5D6D7E" strokeWidth="2" />
          <rect x="19" y="29" width="26" height="11" rx="3" fill="#F5B041" stroke="#873600" strokeWidth="2" />
          <rect x="19" y="40" width="26" height="12" rx="3" fill="#E5E8E8" stroke="#5D6D7E" strokeWidth="2" />
        </g>
      )}
      {artId === 'friends' && (
        <g>
          <circle cx="23" cy="22" r="8" fill="#F5CBA7" stroke="#784212" strokeWidth="2" />
          <path d="M12 48 C12 36 34 36 34 48 Z" fill="#E74C3C" stroke="#78281F" strokeWidth="2" />
          <circle cx="41" cy="24" r="8" fill="#D4AC0D" stroke="#784212" strokeWidth="2" />
          <path d="M30 48 C30 37 52 37 52 48 Z" fill="#2E86C1" stroke="#1B4F72" strokeWidth="2" />
        </g>
      )}
    </svg>
  );
};
