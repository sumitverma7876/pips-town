import React, { useState } from 'react';
import { ArrowLeft, Check, ShieldCheck, Users } from 'lucide-react';
import { Pip } from '../../art/Pip';
import { BuddyArt } from '../../art/Buddies';
import { KidButton } from '../../components/KidButton';
import { getDefaultDailyLimit } from '../../state/storage';
import { BuddyId, ChildAge, ChildProfile, LanguageMode, PlayMode } from '../../types/app';

interface OnboardingFlowProps {
  initialConsent: boolean;
  existingProfiles: ChildProfile[];
  onComplete: (profile: ChildProfile, consentGiven: boolean) => void;
  onSelectExisting?: (profileId: string) => void;
  onCancelAddChild?: () => void;
  startAtChildSetup?: boolean;
}

const BUDDIES: { id: BuddyId; label: string }[] = [
  { id: 'tiger', label: 'Tiger' },
  { id: 'elephant', label: 'Elephant' },
  { id: 'peacock', label: 'Peacock' },
  { id: 'monkey', label: 'Monkey' },
  { id: 'turtle', label: 'Turtle' },
  { id: 'fox', label: 'Fox' },
];

const AGES: ChildAge[] = [4, 5, 6, 7, 8, 9, 10];

export const OnboardingFlow: React.FC<OnboardingFlowProps> = ({
  initialConsent,
  existingProfiles,
  onComplete,
  onSelectExisting,
  onCancelAddChild,
  startAtChildSetup = false,
}) => {
  const [step, setStep] = useState<'splash' | 'consent' | 'child' | 'buddy' | 'mode'>(
    startAtChildSetup ? 'child' : 'splash'
  );
  const [consentChecked, setConsentChecked] = useState(initialConsent);
  const [name, setName] = useState('');
  const [age, setAge] = useState<ChildAge>(5);
  const [language, setLanguage] = useState<LanguageMode>('en');
  const [buddy, setBuddy] = useState<BuddyId>('tiger');
  const [playMode, setPlayMode] = useState<PlayMode>('together');

  const handleAgeSelect = (selectedAge: ChildAge) => {
    setAge(selectedAge);
    setPlayMode(selectedAge <= 6 ? 'together' : 'solo');
  };

  const handleFinish = () => {
    const trimmed = name.trim().slice(0, 16) || 'Pip Friend';
    const profile: ChildProfile = {
      id: `child-${Date.now()}`,
      name: trimmed,
      age,
      language,
      buddy,
      playMode,
      showParentTips: playMode === 'together',
      dailyLimitMinutes: getDefaultDailyLimit(age),
      createdAt: new Date().toISOString(),
    };
    onComplete(profile, consentChecked);
  };

  if (step === 'splash') {
    return (
      <div
        className="app-frame"
        style={{
          padding: '32px 20px',
          justifyContent: 'space-between',
          alignItems: 'center',
          background: 'var(--color-primary)',
          color: '#fff',
        }}
      >
        <div />

        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px', textAlign: 'center' }}>
          <Pip pose="hello" size={140} />
          <h1
            className="font-display"
            style={{
              fontSize: '38px',
              lineHeight: 1.1,
              margin: 0,
              color: '#fff',
            }}
          >
            Pip’s Town
          </h1>
          <p style={{ margin: 0, fontSize: '16px', color: 'rgba(255,255,255,0.88)', fontWeight: 600 }}>
            Learn real-world skills through play
          </p>
        </div>

        <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {existingProfiles.length > 0 && onSelectExisting && (
            <div
              style={{
                background: 'var(--color-paper)',
                color: 'var(--color-foreground)',
                borderRadius: 'var(--radius-lg)',
                padding: '14px',
                boxShadow: 'var(--shadow-paper)',
              }}
            >
              <div style={{ fontSize: '14px', fontWeight: 700, color: 'var(--color-ink-soft)', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Users size={16} /> Returning family
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {existingProfiles.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    className="tactile-card"
                    onClick={() => onSelectExisting(p.id)}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '8px',
                      padding: '8px 12px',
                      borderRadius: 'var(--radius-md)',
                      background: '#EFF6FF',
                      border: '2px solid var(--color-locked-edge)',
                      boxShadow: '0 4px 0 var(--color-locked-edge)',
                      fontWeight: 700,
                      fontSize: '15px',
                      minHeight: '44px',
                    }}
                  >
                    <BuddyArt buddy={p.buddy} size={26} />
                    <span>{p.name}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          <KidButton
            variant="paper"
            size="lg"
            fullWidth
            onClick={() => setStep(initialConsent ? 'child' : 'consent')}
            style={{ color: 'var(--color-primary-edge)' }}
          >
            {existingProfiles.length > 0 ? 'Add another child' : 'GET STARTED'}
          </KidButton>
        </div>
      </div>
    );
  }

  if (step === 'consent') {
    return (
      <div key={step} className="app-frame animate-fade-in" style={{ padding: '20px', justifyContent: 'space-between' }}>
        <div>
          <button
            type="button"
            aria-label="Back"
            className="tactile-icon-btn"
            onClick={() => setStep('splash')}
            style={{ minWidth: '44px', minHeight: '44px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
          >
            <ArrowLeft size={24} strokeWidth={2} />
          </button>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '8px' }}>
            <ShieldCheck size={28} color="var(--color-leaf)" />
            <h2 style={{ margin: 0, fontSize: '24px', fontWeight: 800 }}>For Grown-ups</h2>
          </div>
          <div
            className="font-parent"
            style={{
              background: 'var(--color-paper)',
              borderRadius: 'var(--radius-lg)',
              padding: '16px',
              marginTop: '14px',
              boxShadow: 'var(--shadow-paper)',
              fontSize: '15px',
              lineHeight: 1.55,
            }}
          >
            <p style={{ margin: '0 0 10px' }}>
              <strong>Pip’s Town</strong> teaches everyday money skills for children aged <strong>4 to 10</strong> in English or Hindi.
            </p>
            <ul style={{ margin: '0 0 10px', paddingLeft: '18px' }}>
              <li>Short lessons (~3–5 minutes each).</li>
              <li>No ads, chat, real money, or strangers in this prototype.</li>
              <li>All coins and prices are fictional teaching examples.</li>
              <li>Profile data is saved locally in this browser.</li>
            </ul>
            <label
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '10px',
                marginTop: '12px',
                padding: '10px',
                borderRadius: 'var(--radius-sm)',
                background: 'var(--color-leaf-soft)',
                cursor: 'pointer',
                fontWeight: 600,
              }}
            >
              <input
                type="checkbox"
                checked={consentChecked}
                onChange={(e) => setConsentChecked(e.target.checked)}
                style={{ width: '20px', height: '20px', marginTop: '2px', accentColor: 'var(--color-leaf)' }}
              />
              <span>I am a parent or guardian and agree to save this child profile locally in the browser.</span>
            </label>
          </div>
        </div>

        <KidButton
          variant="leaf"
          size="lg"
          fullWidth
          disabled={!consentChecked}
          onClick={() => setStep('child')}
        >
          Continue
        </KidButton>
      </div>
    );
  }

  if (step === 'child') {
    return (
      <div key={step} className="app-frame animate-fade-in" style={{ padding: '20px', justifyContent: 'space-between' }}>
        <div>
          <button
            type="button"
            aria-label="Back"
            className="tactile-icon-btn"
            onClick={() => {
              if (startAtChildSetup && onCancelAddChild) onCancelAddChild();
              else setStep(initialConsent ? 'splash' : 'consent');
            }}
            style={{ minWidth: '44px', minHeight: '44px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
          >
            <ArrowLeft size={24} strokeWidth={2} />
          </button>

          <h2 style={{ margin: '6px 0 14px', fontSize: '26px', fontWeight: 800 }}>Who is playing?</h2>

          <label style={{ display: 'block', fontWeight: 700, marginBottom: '6px' }} htmlFor="child-name-input">
            First name or nickname
          </label>
          <input
            id="child-name-input"
            type="text"
            maxLength={16}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Aarav"
            style={{
              width: '100%',
              padding: '12px 14px',
              fontSize: '18px',
              fontWeight: 700,
              borderRadius: 'var(--radius-md)',
              border: '2px solid var(--color-locked-edge)',
              background: 'var(--color-paper)',
              color: 'var(--color-foreground)',
              fontFamily: 'var(--font-kid)',
            }}
          />

          <div style={{ marginTop: '18px', fontWeight: 700, marginBottom: '8px' }}>Age</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {AGES.map((a) => {
              const selected = age === a;
              return (
                <button
                  key={a}
                  type="button"
                  className="tactile-card"
                  onClick={() => handleAgeSelect(a)}
                  aria-pressed={selected}
                  style={{
                    minWidth: '44px',
                    minHeight: '44px',
                    padding: '0 12px',
                    borderRadius: 'var(--radius-md)',
                    fontWeight: 800,
                    fontSize: '17px',
                    background: selected ? 'var(--color-primary)' : 'var(--color-paper)',
                    color: selected ? '#fff' : 'var(--color-foreground)',
                    border: `2px solid ${selected ? 'var(--color-primary-edge)' : 'var(--color-locked-edge)'}`,
                    boxShadow: selected ? '0 4px 0 var(--color-primary-edge)' : '0 4px 0 var(--color-locked-edge)',
                  }}
                >
                  {a}
                </button>
              );
            })}
          </div>

          <div style={{ marginTop: '18px', fontWeight: 700, marginBottom: '8px' }}>Language</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
            {(
              [
                { id: 'hi-en', label: 'Hinglish' },
                { id: 'en', label: 'English' },
              ] as { id: LanguageMode; label: string }[]
            ).map((opt) => {
              const selected = language === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  className="tactile-card"
                  onClick={() => setLanguage(opt.id)}
                  aria-pressed={selected}
                  style={{
                    minHeight: '48px',
                    padding: '10px 14px',
                    borderRadius: 'var(--radius-md)',
                    textAlign: 'center',
                    fontWeight: 800,
                    fontSize: '16px',
                    background: selected ? '#EFF6FF' : 'var(--color-paper)',
                    color: selected ? 'var(--color-primary-edge)' : 'var(--color-foreground)',
                    border: `2px solid ${selected ? 'var(--color-primary)' : 'var(--color-locked-edge)'}`,
                    boxShadow: selected
                      ? '0 4px 0 var(--color-primary-edge)'
                      : '0 4px 0 var(--color-locked-edge)',
                    transition: 'transform 100ms ease, box-shadow 100ms ease',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '6px',
                  }}
                >
                  <span>{opt.label}</span>
                  {selected && <Check size={18} color="var(--color-primary)" />}
                </button>
              );
            })}
          </div>
        </div>

        <KidButton variant="primary" size="lg" fullWidth onClick={() => setStep('buddy')}>
          Next: Pick a buddy
        </KidButton>
      </div>
    );
  }

  if (step === 'buddy') {
    return (
      <div key={step} className="app-frame animate-fade-in" style={{ padding: '20px', justifyContent: 'space-between' }}>
        <div>
          <button
            type="button"
            aria-label="Back"
            className="tactile-icon-btn"
            onClick={() => setStep('child')}
            style={{ minWidth: '44px', minHeight: '44px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
          >
            <ArrowLeft size={24} strokeWidth={2} />
          </button>
          <h2 style={{ margin: '6px 0 14px', fontSize: '26px', fontWeight: 800 }}>Pick your buddy!</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' }}>
            {BUDDIES.map((b) => {
              const selected = buddy === b.id;
              return (
                <button
                  key={b.id}
                  type="button"
                  className="tactile-card"
                  onClick={() => setBuddy(b.id)}
                  aria-pressed={selected}
                  style={{
                    background: selected ? '#EFF6FF' : 'var(--color-paper)',
                    border: `2px solid ${selected ? 'var(--color-primary)' : 'var(--color-locked-edge)'}`,
                    borderRadius: 'var(--radius-lg)',
                    padding: '12px 8px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '6px',
                    boxShadow: selected ? '0 4px 0 var(--color-primary-edge)' : '0 4px 0 var(--color-locked-edge)',
                  }}
                >
                  <BuddyArt buddy={b.id} size={52} />
                  <span style={{ fontWeight: 700, fontSize: '14px' }}>{b.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <KidButton variant="primary" size="lg" fullWidth onClick={() => setStep('mode')}>
          Next: Play mode
        </KidButton>
      </div>
    );
  }

  return (
    <div key={step} className="app-frame animate-fade-in" style={{ padding: '20px', justifyContent: 'space-between' }}>
      <div>
        <button
          type="button"
          aria-label="Back"
          className="tactile-icon-btn"
          onClick={() => setStep('buddy')}
          style={{ minWidth: '44px', minHeight: '44px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
        >
          <ArrowLeft size={24} strokeWidth={2} />
        </button>
        <h2 style={{ margin: '6px 0 14px', fontSize: '26px', fontWeight: 800 }}>How will you play?</h2>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <button
            type="button"
            className="tactile-card"
            onClick={() => setPlayMode('together')}
            aria-pressed={playMode === 'together'}
            style={{
              padding: '16px',
              borderRadius: 'var(--radius-lg)',
              textAlign: 'left',
              background: playMode === 'together' ? '#EFF6FF' : 'var(--color-paper)',
              border: `2px solid ${playMode === 'together' ? 'var(--color-primary)' : 'var(--color-locked-edge)'}`,
              boxShadow: playMode === 'together' ? '0 4px 0 var(--color-primary-edge)' : '0 4px 0 var(--color-locked-edge)',
            }}
          >
            <div style={{ fontWeight: 800, fontSize: '18px' }}>
              Together {age <= 6 ? '(Recommended)' : ''}
            </div>
            <div style={{ fontSize: '14px', color: 'var(--color-ink-soft)', marginTop: '4px' }}>
              Shows helpful parent tips while your child taps and explores.
            </div>
          </button>

          <button
            type="button"
            className="tactile-card"
            onClick={() => setPlayMode('solo')}
            aria-pressed={playMode === 'solo'}
            style={{
              padding: '16px',
              borderRadius: 'var(--radius-lg)',
              textAlign: 'left',
              background: playMode === 'solo' ? '#EFF6FF' : 'var(--color-paper)',
              border: `2px solid ${playMode === 'solo' ? 'var(--color-primary)' : 'var(--color-locked-edge)'}`,
              boxShadow: playMode === 'solo' ? '0 4px 0 var(--color-primary-edge)' : '0 4px 0 var(--color-locked-edge)',
            }}
          >
            <div style={{ fontWeight: 800, fontSize: '18px' }}>
              Solo {age >= 7 ? '(Recommended)' : ''}
            </div>
            <div style={{ fontSize: '14px', color: 'var(--color-ink-soft)', marginTop: '4px' }}>
              Pip guides your child directly through each lesson.
            </div>
          </button>
        </div>
      </div>

      <KidButton variant="leaf" size="lg" fullWidth onClick={handleFinish}>
        Enter Pip’s Town!
      </KidButton>
    </div>
  );
};
