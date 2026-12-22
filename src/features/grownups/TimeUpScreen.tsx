import React from 'react';
import { Pip } from '../../art/Pip';
import { KidButton } from '../../components/KidButton';
import { ChildProfile } from '../../types/app';

interface TimeUpScreenProps {
  profile: ChildProfile;
  allProfiles: ChildProfile[];
  onSwitchProfile: (profileId: string) => void;
  onGrantExtraTime: () => void;
}

export const TimeUpScreen: React.FC<TimeUpScreenProps> = ({
  profile,
  allProfiles,
  onSwitchProfile,
  onGrantExtraTime,
}) => {
  return (
    <div
      className="app-frame"
      style={{
        background: 'var(--color-night)',
        color: '#fff',
        padding: '32px 20px',
        justifyContent: 'space-between',
        alignItems: 'center',
        textAlign: 'center',
      }}
    >
      <div>
        <h1 className="font-kid" style={{ margin: '12px 0 8px', fontSize: '32px', fontWeight: 700, color: 'var(--color-sun)' }}>
          Time to rest!
        </h1>
        <p style={{ margin: 0, fontSize: '16px', color: 'oklch(0.9 0.02 265)', lineHeight: 1.5 }}>
          {profile.name}’s play time for today is finished. Pip is going to sleep—see you tomorrow!
        </p>
      </div>

      <Pip pose="sleeping" size={140} />

      <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {allProfiles.length > 1 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '8px', marginBottom: '6px' }}>
            {allProfiles
              .filter((p) => p.id !== profile.id)
              .map((p) => (
                <KidButton key={p.id} variant="paper" size="sm" onClick={() => onSwitchProfile(p.id)}>
                  Switch to {p.name}
                </KidButton>
              ))}
          </div>
        )}

        <KidButton variant="sun" size="lg" fullWidth onClick={onGrantExtraTime}>
          Grown-up: Add 10 more minutes
        </KidButton>
      </div>
    </div>
  );
};
