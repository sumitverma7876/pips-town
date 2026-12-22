import React, { useState } from 'react';
import { Trash2, UserPlus, Users } from 'lucide-react';
import { KidButton } from '../../components/KidButton';
import {
  ChildAge,
  ChildProfile,
  ChildProgress,
  DailyLimitMinutes,
  LanguageMode,
  PlayMode,
} from '../../types/app';

interface GrownupsViewProps {
  profile: ChildProfile;
  allProfiles: ChildProfile[];
  progress: ChildProgress;
  onUpdateProfile: (updated: ChildProfile) => void;
  onSwitchProfile: (profileId: string) => void;
  onAddChild: () => void;
  onResetProgress: (profileId: string) => void;
  onRemoveProfile: (profileId: string) => void;
}

const AGES: ChildAge[] = [4, 5, 6, 7, 8, 9, 10];
const LIMITS: DailyLimitMinutes[] = [15, 20, 30, 45];

export const GrownupsView: React.FC<GrownupsViewProps> = ({
  profile,
  allProfiles,
  progress,
  onUpdateProfile,
  onSwitchProfile,
  onAddChild,
  onResetProgress,
  onRemoveProfile,
}) => {
  const [confirmAction, setConfirmAction] = useState<'reset' | 'remove' | null>(null);

  const completedLessons = Object.keys(progress.completedNodes).length;
  const activeMins = Math.floor(progress.activeSecondsToday / 60);

  return (
    <div className="font-parent" style={{ flex: 1, padding: '18px 16px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <div>
        <h1 style={{ margin: '0 0 4px', fontSize: '24px', fontWeight: 800 }}>Grown-ups</h1>
        <p style={{ margin: 0, fontSize: '14px', color: 'var(--color-ink-soft)' }}>
          Manage {profile.name}’s settings, time limit, and sibling profiles.
        </p>
      </div>

      {/* Progress Summary */}
      <section style={{ background: 'var(--color-paper)', borderRadius: 'var(--radius-lg)', padding: '14px', boxShadow: 'var(--shadow-paper)' }}>
        <h2 style={{ margin: '0 0 10px', fontSize: '16px', fontWeight: 800 }}>Progress Summary</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px', textAlign: 'center' }}>
          <div style={{ background: 'var(--color-background)', padding: '8px', borderRadius: 'var(--radius-sm)' }}>
            <div style={{ fontSize: '20px', fontWeight: 800 }}>{completedLessons}</div>
            <div style={{ fontSize: '12px', color: 'var(--color-ink-soft)' }}>Completed</div>
          </div>
          <div style={{ background: 'var(--color-background)', padding: '8px', borderRadius: 'var(--radius-sm)' }}>
            <div style={{ fontSize: '20px', fontWeight: 800 }}>{progress.coins}</div>
            <div style={{ fontSize: '12px', color: 'var(--color-ink-soft)' }}>Coins</div>
          </div>
          <div style={{ background: 'var(--color-background)', padding: '8px', borderRadius: 'var(--radius-sm)' }}>
            <div style={{ fontSize: '20px', fontWeight: 800 }}>{activeMins}m</div>
            <div style={{ fontSize: '12px', color: 'var(--color-ink-soft)' }}>Today</div>
          </div>
        </div>
      </section>

      {/* Child settings */}
      <section style={{ background: 'var(--color-paper)', borderRadius: 'var(--radius-lg)', padding: '14px', boxShadow: 'var(--shadow-paper)', display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <h2 style={{ margin: 0, fontSize: '16px', fontWeight: 800 }}>Child Settings</h2>

        <div>
          <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, marginBottom: '4px' }}>Age</label>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
            {AGES.map((a) => (
              <button
                key={a}
                type="button"
                onClick={() => onUpdateProfile({ ...profile, age: a })}
                style={{
                  minWidth: '38px',
                  minHeight: '38px',
                  borderRadius: 'var(--radius-sm)',
                  fontWeight: 700,
                  background: profile.age === a ? 'var(--color-primary)' : 'var(--color-background)',
                  color: profile.age === a ? '#fff' : 'var(--color-foreground)',
                }}
              >
                {a}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, marginBottom: '6px' }}>Language</label>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '8px' }}>
            {(
              [
                { id: 'hi-en', label: 'Hinglish' },
                { id: 'en', label: 'English' },
              ] as { id: LanguageMode; label: string }[]
            ).map((opt) => {
              const selected = profile.language === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onUpdateProfile({ ...profile, language: opt.id })}
                  style={{
                    minHeight: '42px',
                    borderRadius: 'var(--radius-sm)',
                    fontWeight: 700,
                    fontSize: '14px',
                    background: selected ? '#EFF6FF' : 'var(--color-paper)',
                    color: selected ? 'var(--color-primary-edge)' : 'var(--color-foreground)',
                    border: `2px solid ${selected ? 'var(--color-primary)' : 'var(--color-locked-edge)'}`,
                    boxShadow: selected
                      ? '0 3px 0 var(--color-primary-edge)'
                      : '0 3px 0 var(--color-locked-edge)',
                  }}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, marginBottom: '4px' }}>Play Mode</label>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
            {(['together', 'solo'] as PlayMode[]).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => onUpdateProfile({ ...profile, playMode: m, showParentTips: m === 'together' })}
                style={{
                  minHeight: '40px',
                  borderRadius: 'var(--radius-sm)',
                  fontWeight: 700,
                  textTransform: 'capitalize',
                  background: profile.playMode === m ? 'var(--color-primary)' : 'var(--color-background)',
                  color: profile.playMode === m ? '#fff' : 'var(--color-foreground)',
                }}
              >
                {m}
              </button>
            ))}
          </div>
        </div>

        <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '14px', fontWeight: 700 }}>
          <span>Show parent tips in lessons</span>
          <input
            type="checkbox"
            checked={profile.showParentTips}
            onChange={(e) => onUpdateProfile({ ...profile, showParentTips: e.target.checked })}
            style={{ width: '20px', height: '20px' }}
          />
        </label>

        <div>
          <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, marginBottom: '4px' }}>Daily Play Limit</label>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '6px' }}>
            {LIMITS.map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => onUpdateProfile({ ...profile, dailyLimitMinutes: l })}
                style={{
                  minHeight: '40px',
                  borderRadius: 'var(--radius-sm)',
                  fontWeight: 700,
                  background: profile.dailyLimitMinutes === l ? 'var(--color-primary)' : 'var(--color-background)',
                  color: profile.dailyLimitMinutes === l ? '#fff' : 'var(--color-foreground)',
                }}
              >
                {l}m
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Switch / Add Child */}
      <section style={{ background: 'var(--color-paper)', borderRadius: 'var(--radius-lg)', padding: '14px', boxShadow: 'var(--shadow-paper)', display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <h2 style={{ margin: 0, fontSize: '16px', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '6px' }}>
          <Users size={16} /> Profiles
        </h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          {allProfiles.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => onSwitchProfile(p.id)}
              style={{
                padding: '8px 12px',
                borderRadius: 'var(--radius-md)',
                fontWeight: 700,
                background: p.id === profile.id ? 'var(--color-primary)' : 'var(--color-background)',
                color: p.id === profile.id ? '#fff' : 'var(--color-foreground)',
              }}
            >
              {p.name}
            </button>
          ))}
        </div>
        <KidButton variant="paper" size="sm" onClick={onAddChild}>
          <UserPlus size={16} /> Add child
        </KidButton>
      </section>

      {/* Destructive actions */}
      <section style={{ display: 'flex', gap: '10px' }}>
        <KidButton variant="paper" size="sm" fullWidth onClick={() => setConfirmAction('reset')}>
          Reset progress
        </KidButton>
        <KidButton variant="danger" size="sm" fullWidth onClick={() => setConfirmAction('remove')}>
          <Trash2 size={15} /> Remove profile
        </KidButton>
      </section>

      {confirmAction && (
        <div
          role="dialog"
          aria-label="Confirm action"
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 70,
            background: 'oklch(0.25 0.06 265 / 0.35)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px',
          }}
        >
          <div style={{ width: '100%', maxWidth: '340px', background: 'var(--color-paper)', borderRadius: 'var(--radius-lg)', padding: '20px', boxShadow: 'var(--shadow-card)' }}>
            <h3 style={{ margin: '0 0 8px', fontSize: '18px', fontWeight: 800 }}>
              {confirmAction === 'reset' ? `Reset ${profile.name}’s progress?` : `Remove ${profile.name}’s profile?`}
            </h3>
            <p style={{ margin: '0 0 16px', fontSize: '14px', color: 'var(--color-ink-soft)' }}>
              {confirmAction === 'reset'
                ? 'This clears stars, coins, and stickers for this child only.'
                : 'This permanently deletes this child profile from this browser.'}
            </p>
            <div style={{ display: 'flex', gap: '10px' }}>
              <KidButton variant="paper" fullWidth onClick={() => setConfirmAction(null)}>
                Cancel
              </KidButton>
              <KidButton
                variant="danger"
                fullWidth
                onClick={() => {
                  const action = confirmAction;
                  setConfirmAction(null);
                  if (action === 'reset') onResetProgress(profile.id);
                  else onRemoveProfile(profile.id);
                }}
              >
                Confirm
              </KidButton>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
