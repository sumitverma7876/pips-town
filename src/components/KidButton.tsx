import React from 'react';

interface KidButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'leaf' | 'sun' | 'paper' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
}

const VARIANT_STYLES: Record<NonNullable<KidButtonProps['variant']>, { bg: string; edge: string; text: string }> = {
  primary: {
    bg: 'var(--color-primary)',
    edge: 'var(--color-primary-edge)',
    text: '#ffffff',
  },
  leaf: {
    bg: 'var(--color-leaf)',
    edge: 'var(--color-leaf-edge)',
    text: '#ffffff',
  },
  sun: {
    bg: 'var(--color-sun)',
    edge: 'oklch(0.72 0.14 82)',
    text: 'var(--color-foreground)',
  },
  paper: {
    bg: 'var(--color-paper)',
    edge: 'var(--color-locked-edge)',
    text: 'var(--color-foreground)',
  },
  danger: {
    bg: 'oklch(0.55 0.18 28)',
    edge: 'oklch(0.4 0.15 28)',
    text: '#ffffff',
  },
};

export const KidButton: React.FC<KidButtonProps> = ({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className = '',
  style,
  disabled,
  children,
  ...rest
}) => {
  const v = VARIANT_STYLES[variant];
  const pad = size === 'sm' ? '8px 14px' : size === 'lg' ? '14px 24px' : '11px 18px';
  const fontSize = size === 'sm' ? '15px' : size === 'lg' ? '19px' : '17px';

  return (
    <button
      disabled={disabled}
      className={`kid-btn ${className}`}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '8px',
        width: fullWidth ? '100%' : undefined,
        padding: pad,
        fontSize,
        fontWeight: 700,
        borderRadius: 'var(--radius-md)',
        backgroundColor: disabled ? 'var(--color-locked-face)' : v.bg,
        color: disabled ? 'var(--color-ink-soft)' : v.text,
        border: variant === 'paper' && !disabled ? '2px solid var(--color-locked-edge)' : 'none',
        boxShadow: disabled ? 'none' : `0 4px 0 ${v.edge}`,
        transition: 'transform 100ms ease, box-shadow 100ms ease, filter 120ms ease',
        minHeight: size === 'lg' ? '50px' : '44px',
        letterSpacing: size === 'lg' ? '0.02em' : undefined,
        ...style,
      }}
      onPointerDown={(e) => {
        if (!disabled) {
          e.currentTarget.style.transform = 'translateY(3px)';
          e.currentTarget.style.boxShadow = `0 1px 0 ${v.edge}`;
        }
        rest.onPointerDown?.(e);
      }}
      onPointerUp={(e) => {
        e.currentTarget.style.transform = '';
        e.currentTarget.style.boxShadow = disabled ? 'none' : `0 4px 0 ${v.edge}`;
        rest.onPointerUp?.(e);
      }}
      onPointerLeave={(e) => {
        e.currentTarget.style.transform = '';
        e.currentTarget.style.boxShadow = disabled ? 'none' : `0 4px 0 ${v.edge}`;
        rest.onPointerLeave?.(e);
      }}
      {...rest}
    >
      {children}
    </button>
  );
};
