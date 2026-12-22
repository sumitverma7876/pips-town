import React from 'react';
import { Flame, Settings } from 'lucide-react';
import { BuddyArt } from '../art/Buddies';
import { ObjectArt } from '../art/Objects';
import { HoldButton } from './HoldButton';
import { ChildProfile, ChildProgress } from '../types/app';

interface TopBarProps {
  profile: ChildProfile;
  progress: ChildProgress;
  onOpenGrownups?: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({ profile, progress, onOpenGrownups }) => {
  const dailyDone = Math.min(3, progress.dailyLessonsCount);
  const ringPct = (dailyDone / 3) * 100;

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 45,
        background: 'oklch(0.995 0.006 85 / 0.94)',
        backdropFilter: 'blur(6px)',
        borderBottom: '2px solid oklch(0.88 0.03 80)',
        padding: '8px 10px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '6px',
      }}
    >
      {/* Buddy + Name (truncates first) */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          minWidth: 0,
          flex: '1 1 auto',
          background: 'var(--color-background)',
          padding: '4px 10px 4px 6px',
          borderRadius: 'var(--radius-pill)',
          border: '1.5px solid var(--color-locked-edge)',
        }}
      >
        <BuddyArt buddy={profile.buddy} size={24} />
        <span
          style={{
            fontWeight: 800,
            fontSize: '14px',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}
        >
          {profile.name}
        </span>
      </div>

      {/* Streak */}
      <div
        aria-label={`Streak: ${progress.streak} days`}
        style={{
          flexShrink: 0,
          display: 'flex',
          alignItems: 'center',
          gap: '3px',
          background: 'var(--color-sun-soft)',
          padding: '4px 8px',
          borderRadius: 'var(--radius-pill)',
          fontWeight: 800,
          fontSize: '14px',
          color: 'var(--color-sun-ink)',
        }}
      >
        <Flame size={15} fill="var(--color-saffron)" color="var(--color-mango)" />
        <span>{progress.streak}</span>
      </div>

      {/* Pretend coins */}
      <div
        aria-label={`Coins: ${progress.coins}`}
        style={{
          flexShrink: 0,
          display: 'flex',
          alignItems: 'center',
          gap: '4px',
          background: 'var(--color-sun-soft)',
          padding: '4px 8px',
          borderRadius: 'var(--radius-pill)',
          fontWeight: 800,
          fontSize: '14px',
          color: 'var(--color-sun-ink)',
        }}
      >
        <ObjectArt artId="coin-5" size={18} />
        <span>{progress.coins}</span>
      </div>

      {/* Daily goal ring */}
      <div
        aria-label={`Daily goal: ${dailyDone} of 3 lessons`}
        style={{
          flexShrink: 0,
          display: 'flex',
          alignItems: 'center',
          gap: '4px',
          background: dailyDone >= 3 ? 'var(--color-leaf-soft)' : 'var(--color-background)',
          padding: '4px 8px',
          borderRadius: 'var(--radius-pill)',
          fontWeight: 800,
          fontSize: '13px',
          border: '1.5px solid var(--color-locked-edge)',
        }}
      >
        <svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true">
          <circle cx="10" cy="10" r="7.5" fill="none" stroke="var(--color-locked-edge)" strokeWidth="3" />
          <circle
            cx="10"
            cy="10"
            r="7.5"
            fill="none"
            stroke="var(--color-leaf)"
            strokeWidth="3"
            strokeDasharray={`${(ringPct / 100) * 47.1} 47.1`}
            transform="rotate(-90 10 10)"
            strokeLinecap="round"
          />
        </svg>
        <span>{dailyDone}/3</span>
      </div>

      {onOpenGrownups && (
        <button
          type="button"
          aria-label="Grown-ups settings"
          onClick={onOpenGrownups}
          style={{
            width: '36px',
            height: '36px',
            borderRadius: '50%',
            background: 'var(--color-background)',
            border: '1.5px solid var(--color-locked-edge)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--color-ink-soft)',
            flexShrink: 0,
          }}
        >
          <Settings size={16} />
        </button>
      )}
    </header>
  );
};
