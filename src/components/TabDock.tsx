import React from 'react';
import { Compass, Map, Sparkles } from 'lucide-react';

export type NavTab = 'street' | 'explore' | 'stickers' | 'grownups';

interface TabDockProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
}

export const TabDock: React.FC<TabDockProps> = ({ activeTab, onSelectTab }) => {
  return (
    <nav
      aria-label="Main navigation"
      style={{
        position: 'sticky',
        bottom: 0,
        zIndex: 30,
        padding: '8px 12px calc(8px + env(safe-area-inset-bottom, 0px))',
        background: 'linear-gradient(180deg, transparent 0%, oklch(0.965 0.022 85 / 0.9) 30%)',
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          pointerEvents: 'auto',
          background: 'var(--color-paper)',
          borderRadius: 'var(--radius-lg)',
          padding: '6px',
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '6px',
          boxShadow: 'var(--shadow-card)',
          border: '2px solid oklch(0.88 0.03 80)',
        }}
      >
        <button
          type="button"
          onClick={() => onSelectTab('street')}
          aria-current={activeTab === 'street' ? 'page' : undefined}
          style={{
            minHeight: '46px',
            borderRadius: 'var(--radius-md)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '6px',
            fontWeight: 800,
            fontSize: '14px',
            background: activeTab === 'street' ? 'var(--color-primary)' : 'transparent',
            color: activeTab === 'street' ? '#fff' : 'var(--color-ink-soft)',
          }}
        >
          <Map size={18} />
          <span>Street</span>
        </button>

        <button
          type="button"
          onClick={() => onSelectTab('explore')}
          aria-current={activeTab === 'explore' ? 'page' : undefined}
          style={{
            minHeight: '46px',
            borderRadius: 'var(--radius-md)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '6px',
            fontWeight: 800,
            fontSize: '14px',
            background: activeTab === 'explore' ? 'var(--color-primary)' : 'transparent',
            color: activeTab === 'explore' ? '#fff' : 'var(--color-ink-soft)',
          }}
        >
          <Compass size={18} />
          <span>Explore</span>
        </button>

        <button
          type="button"
          onClick={() => onSelectTab('stickers')}
          aria-current={activeTab === 'stickers' ? 'page' : undefined}
          style={{
            minHeight: '46px',
            borderRadius: 'var(--radius-md)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '6px',
            fontWeight: 800,
            fontSize: '14px',
            background: activeTab === 'stickers' ? 'var(--color-primary)' : 'transparent',
            color: activeTab === 'stickers' ? '#fff' : 'var(--color-ink-soft)',
          }}
        >
          <Sparkles size={18} />
          <span>Stickers</span>
        </button>
      </div>
    </nav>
  );
};
