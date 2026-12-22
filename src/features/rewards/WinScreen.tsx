import React, { useEffect } from 'react';
import { Star } from 'lucide-react';
import { Pip } from '../../art/Pip';
import { ObjectArt } from '../../art/Objects';
import { KidButton } from '../../components/KidButton';
import { playWinSound } from '../../utils/sounds';

interface WinScreenProps {
  stars: number;
  coinsEarned: number;
  reachedDailyGoalNow: boolean;
  onContinue: () => void;
}

export const WinScreen: React.FC<WinScreenProps> = ({
  stars,
  coinsEarned,
  reachedDailyGoalNow,
  onContinue,
}) => {
  useEffect(() => {
    playWinSound();
  }, []);
  return (
    <div
      className="app-frame"
      style={{
        background: 'linear-gradient(180deg, var(--color-saffron-2) 0%, var(--color-saffron) 100%)',
        padding: '28px 20px',
        justifyContent: 'space-between',
        alignItems: 'center',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div style={{ position: 'relative', zIndex: 2, width: '100%' }}>
        <h1
          className="font-display"
          style={{
            margin: '12px 0 8px',
            fontSize: '40px',
            color: '#fff',
            textShadow: '0 3px 0 var(--color-foreground), -2px -2px 0 var(--color-foreground), 2px -2px 0 var(--color-foreground), -2px 2px 0 var(--color-foreground), 2px 2px 0 var(--color-foreground)',
          }}
        >
          Shabaash!
        </h1>

        <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', margin: '12px 0' }}>
          {[1, 2, 3].map((s) => (
            <Star
              key={s}
              size={36}
              fill={s <= stars ? 'var(--color-sun)' : 'oklch(0.99 0.01 85 / 0.35)'}
              color={s <= stars ? 'var(--color-foreground)' : 'oklch(0.99 0.01 85 / 0.6)'}
            />
          ))}
        </div>
      </div>

      <div style={{ position: 'relative', zIndex: 2 }}>
        <Pip pose="cheering" size={140} />
      </div>

      <div style={{ position: 'relative', zIndex: 2, width: '100%', display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {reachedDailyGoalNow && (
          <div
            style={{
              background: 'var(--color-leaf-soft)',
              color: 'var(--color-foreground)',
              padding: '10px 14px',
              borderRadius: 'var(--radius-md)',
              fontWeight: 800,
              fontSize: '15px',
              border: '2px solid var(--color-leaf)',
            }}
          >
            Daily Goal Complete! 3/3 lessons today!
          </div>
        )}

        <div
          style={{
            background: 'var(--color-paper)',
            borderRadius: 'var(--radius-lg)',
            padding: '14px 18px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '10px',
            boxShadow: 'var(--shadow-card)',
            fontSize: '20px',
            fontWeight: 800,
          }}
        >
          <ObjectArt artId="coin-5" size={32} />
          <span>+{coinsEarned} pretend coins</span>
        </div>

        <KidButton variant="primary" size="lg" fullWidth onClick={onContinue}>
          Continue
        </KidButton>
      </div>
    </div>
  );
};
