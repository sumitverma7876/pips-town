import React from 'react';
import { Lock } from 'lucide-react';
import { ALL_STICKERS } from '../../content/curriculum';
import { ObjectArt } from '../../art/Objects';
import { ChildProfile, ChildProgress } from '../../types/app';
import { getDisplayText } from '../../utils/i18n';

interface StickerBookProps {
  profile: ChildProfile;
  progress: ChildProgress;
}

export const StickerBook: React.FC<StickerBookProps> = ({ profile, progress }) => {
  const collectedCount = progress.collectedStickers.length;

  return (
    <div style={{ flex: 1, padding: '18px 16px' }}>
      <h1 className="font-display" style={{ margin: '0 0 4px', fontSize: '28px' }}>
        Sticker Book
      </h1>
      <p style={{ margin: '0 0 16px', color: 'var(--color-ink-soft)', fontWeight: 700, fontSize: '15px' }}>
        {collectedCount === 0
          ? 'Open treasure trunks on the street to collect stickers!'
          : `${collectedCount} of ${ALL_STICKERS.length} stickers collected`}
      </p>

      <div
        style={{
          background: 'oklch(0.93 0.035 80)',
          borderRadius: 'var(--radius-lg)',
          padding: '16px',
          border: '2px dashed var(--color-lane-d)',
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: '12px',
        }}
      >
        {ALL_STICKERS.map((st) => {
          const has = progress.collectedStickers.includes(st.id);
          return (
            <div
              key={st.id}
              style={{
                background: has ? 'var(--color-paper)' : 'oklch(0.96 0.02 80 / 0.6)',
                borderRadius: 'var(--radius-md)',
                padding: '14px 10px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '8px',
                boxShadow: has ? 'var(--shadow-paper)' : 'none',
                border: has ? '2px solid var(--color-sun)' : '2px dashed var(--color-locked-edge)',
              }}
            >
              {has ? (
                <ObjectArt artId={st.artId} size={56} stickerRim />
              ) : (
                <div
                  style={{
                    width: '56px',
                    height: '56px',
                    borderRadius: '50%',
                    background: 'var(--color-locked-face)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Lock size={22} color="var(--color-ink-soft)" />
                </div>
              )}
              <span style={{ fontWeight: 800, fontSize: '14px', textAlign: 'center' }}>
                {has ? getDisplayText(st.name, profile.language) : 'Locked'}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
