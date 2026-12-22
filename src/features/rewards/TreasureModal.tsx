import React, { useState } from 'react';
import { ObjectArt } from '../../art/Objects';
import { KidButton } from '../../components/KidButton';

interface TreasureModalProps {
  stickerName: string;
  stickerArtId: string;
  onClaim: () => void;
}

export const TreasureModal: React.FC<TreasureModalProps> = ({
  stickerName,
  stickerArtId,
  onClaim,
}) => {
  const [opened, setOpened] = useState(false);

  return (
    <div
      className="app-frame"
      style={{
        background: 'linear-gradient(180deg, var(--color-peacock-ground) 0%, var(--color-background) 100%)',
        padding: '28px 20px',
        justifyContent: 'space-between',
        alignItems: 'center',
        textAlign: 'center',
      }}
    >
      <div>
        <h1 className="font-display" style={{ margin: '12px 0 6px', fontSize: '32px' }}>
          {opened ? 'You found a sticker!' : 'Treasure Trunk'}
        </h1>
        <p style={{ margin: 0, color: 'var(--color-ink-soft)', fontWeight: 700 }}>
          {opened ? `${stickerName} + 20 pretend coins` : 'Tap the trunk to open it!'}
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
        {opened ? (
          <div
            style={{
              background: 'var(--color-paper)',
              padding: '24px',
              borderRadius: 'var(--radius-lg)',
              boxShadow: 'var(--shadow-card)',
              border: '3px solid var(--color-sun)',
            }}
          >
            <ObjectArt artId={stickerArtId} size={96} stickerRim />
          </div>
        ) : (
          <button
            type="button"
            aria-label="Open treasure trunk"
            onClick={() => setOpened(true)}
            style={{
              background: 'var(--color-paper)',
              padding: '24px',
              borderRadius: 'var(--radius-lg)',
              boxShadow: 'var(--shadow-card)',
            }}
          >
            <ObjectArt artId="treasure" size={110} />
          </button>
        )}
      </div>

      {opened ? (
        <KidButton variant="primary" size="lg" fullWidth onClick={onClaim}>
          Put in Sticker Book
        </KidButton>
      ) : (
        <KidButton variant="sun" size="lg" fullWidth onClick={() => setOpened(true)}>
          Open Trunk
        </KidButton>
      )}
    </div>
  );
};
