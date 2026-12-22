import React from 'react';

export type PipPose = 'hello' | 'thinking' | 'cheering' | 'peeking' | 'sleeping';

interface PipProps {
  pose?: PipPose;
  size?: number;
  className?: string;
}

export const Pip: React.FC<PipProps> = ({ pose = 'hello', size = 84, className = '' }) => {
  return (
    <img
      src="/assets/icons/pip-hello-256.webp"
      alt=""
      width={size}
      height={size}
      className={className}
      style={{
        objectFit: 'contain',
        display: 'block',
        filter:
          pose === 'sleeping'
            ? 'brightness(0.85) drop-shadow(0 6px 10px rgba(0,0,0,0.22))'
            : 'drop-shadow(0 6px 10px rgba(0,0,0,0.16))',
      }}
      aria-hidden="true"
    />
  );
};
