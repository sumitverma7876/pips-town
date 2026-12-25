import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Lock, Star, Volume2, X } from 'lucide-react';
import { Pip } from '../../art/Pip';
import { ObjectArt } from '../../art/Objects';
import { KidButton } from '../../components/KidButton';
import {
  ChildProfile,
  ChildProgress,
  StreetData,
  StreetNode,
  WorldCurriculum,
} from '../../types/app';
import { getDisplayText, getSpeechLang, getSpeechText, speakText } from '../../utils/i18n';
import { resolveStreetTone } from '../../utils/streetTone';

interface StreetMapProps {
  curriculum: WorldCurriculum;
  profile: ChildProfile;
  progress: ChildProgress;
  onStartNode: (node: StreetNode, street: StreetData) => void;
  onOpenStickers: () => void;
}

const OFFSETS = [0, 52, 78, 52, 0, -52, -78, -52];
const STOP_SPACING = 124;

export const StreetMap: React.FC<StreetMapProps> = ({
  curriculum,
  profile,
  progress,
  onStartNode,
  onOpenStickers,
}) => {
  const [selectedNode, setSelectedNode] = useState<{
    node: StreetNode;
    street: StreetData;
    status: 'current' | 'completed' | 'locked';
    offsetX: number;
  } | null>(null);

  const ticketRef = useRef<HTMLDivElement | null>(null);

  // Flatten all nodes in order to determine current unlocked stop
  const allNodes = useMemo(
    () => curriculum.streets.flatMap((s) => s.nodes.map((n) => ({ node: n, street: s }))),
    [curriculum]
  );

  const isNodeDone = (node: StreetNode) =>
    node.kind === 'treasure'
      ? progress.claimedTreasures.includes(node.id)
      : (progress.completedNodes[node.id] ?? 0) > 0;

  const currentIndex = useMemo(() => {
    const idx = allNodes.findIndex(({ node }) => !isNodeDone(node));
    return idx === -1 ? allNodes.length - 1 : idx;
  }, [allNodes, progress.completedNodes, progress.claimedTreasures]);

  const currentNodeId = allNodes[currentIndex]?.node.id;

  useEffect(() => {
    if (!selectedNode) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedNode(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedNode]);

  useEffect(() => {
    if (selectedNode && ticketRef.current) {
      ticketRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [selectedNode]);

  return (
    <div style={{ flex: 1, position: 'relative' }}>
      {/* Backdrop for dismissing ticket */}
      {selectedNode && (
        <div
          aria-hidden="true"
          className="animate-fade-in"
          onClick={() => setSelectedNode(null)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 40,
            background: 'oklch(0.25 0.06 265 / 0.18)',
          }}
        />
      )}

      {/* Top of town spacer */}

      {/* Streets */}
      {curriculum.streets.map((street) => {
        const tone = resolveStreetTone(street.tone);
        const svgHeight = street.nodes.length * STOP_SPACING + 40;

        // Build smooth winding lane path
        const points = street.nodes.map((_, i) => ({
          x: 150 + OFFSETS[i % OFFSETS.length],
          y: 56 + i * STOP_SPACING,
        }));

        const lanePath = points.reduce((acc, pt, i) => {
          if (i === 0) return `M ${pt.x} ${pt.y}`;
          const prev = points[i - 1];
          const midY = (prev.y + pt.y) / 2;
          return `${acc} C ${prev.x} ${midY}, ${pt.x} ${midY}, ${pt.x} ${pt.y}`;
        }, '');

        return (
          <section
            key={street.id}
            aria-label={getDisplayText(street.title, profile.language)}
            style={{
              backgroundColor: 'var(--color-paper)',
              paddingBottom: '32px',
              position: 'relative',
            }}
          >
            {/* Clean Unit Banner */}
            <div
              style={{
                position: 'sticky',
                top: '54px',
                zIndex: 20,
                padding: '10px 14px 6px',
              }}
            >
              <div
                style={{
                  background: tone.accent,
                  color: '#fff',
                  borderRadius: '18px',
                  padding: '12px 16px',
                  boxShadow: `0 4px 0 ${tone.edge}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '12px',
                }}
              >
                <div style={{ minWidth: 0, flex: 1 }}>
                  <div
                    style={{
                      fontSize: '12px',
                      fontWeight: 800,
                      letterSpacing: '0.04em',
                      opacity: 0.9,
                      textTransform: 'uppercase',
                    }}
                  >
                    Unit {street.unitNumber} • {getDisplayText(street.eyebrow, profile.language)}
                  </div>
                  <h2
                    className="font-display"
                    style={{
                      margin: '2px 0 0',
                      fontSize: '20px',
                      lineHeight: 1.2,
                      color: '#fff',
                    }}
                  >
                    {getDisplayText(street.title, profile.language)}
                  </h2>
                  <p
                    style={{
                      margin: '2px 0 0',
                      fontSize: '13px',
                      fontWeight: 600,
                      opacity: 0.92,
                    }}
                  >
                    {getDisplayText(street.subtitle, profile.language)}
                  </p>
                </div>
                <div
                  style={{
                    width: '48px',
                    borderLeft: '2px solid rgba(0,0,0,0.12)',
                    paddingLeft: '12px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    fontWeight: 800,
                    fontSize: '18px',
                    color: '#fff',
                  }}
                >
                  {street.unitNumber}
                </div>
              </div>
            </div>

            {/* Floating 3D stops on clean white canvas */}
            <div
              style={{
                position: 'relative',
                width: '300px',
                height: `${svgHeight}px`,
                margin: '8px auto 0',
              }}
            >

              {/* Pip in the middle-left whitespace */}
              <div
                style={{
                  position: 'absolute',
                  left: '8px',
                  top: '260px',
                  pointerEvents: 'none',
                  zIndex: 5,
                }}
              >
                <Pip pose="peeking" size={92} />
              </div>

              {street.nodes.map((node, i) => {
                const pt = points[i];
                const done = isNodeDone(node);
                const isCurrent = node.id === currentNodeId && !done;
                const status: 'current' | 'completed' | 'locked' = done
                  ? 'completed'
                  : isCurrent
                  ? 'current'
                  : 'locked';
                const stars = progress.completedNodes[node.id] ?? 0;
                const isSelected = selectedNode?.node.id === node.id;

                return (
                  <div
                    key={node.id}
                    style={{
                      position: 'absolute',
                      left: `${pt.x}px`,
                      top: `${pt.y}px`,
                      transform: 'translate(-50%, -50%)',
                      zIndex: isSelected ? 50 : isCurrent ? 15 : 10,
                    }}
                  >
                    {/* White START speech bubble */}
                    {isCurrent && (
                      <div
                        className="font-display"
                        style={{
                          position: 'absolute',
                          top: '-42px',
                          left: '50%',
                          transform: 'translateX(-50%)',
                          background: '#fff',
                          color: tone.accent,
                          padding: '4px 14px',
                          borderRadius: '12px',
                          fontSize: '14px',
                          fontWeight: 800,
                          border: '2px solid oklch(0.9 0.02 80)',
                          boxShadow: '0 4px 10px rgba(0,0,0,0.08)',
                          whiteSpace: 'nowrap',
                          pointerEvents: 'none',
                        }}
                      >
                        START
                      </div>
                    )}

                    {/* Static outer ring for current stop */}
                    {isCurrent && (
                      <div
                        aria-hidden="true"
                        style={{
                          position: 'absolute',
                          inset: '-10px',
                          borderRadius: '50%',
                          border: '4px solid #DBEAFE',
                          zIndex: -1,
                        }}
                      />
                    )}

                    <button
                      type="button"
                      aria-label={`${getDisplayText(node.title, profile.language)} (${status})`}
                      onClick={() =>
                        setSelectedNode({
                          node,
                          street,
                          status,
                          offsetX: OFFSETS[i % OFFSETS.length],
                        })
                      }
                      style={{
                        width: '84px',
                        height: '84px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transform: isCurrent ? 'scale(1.08)' : undefined,
                      }}
                    >
                      <span
                        style={{
                          width: status === 'locked' ? '80px' : '84px',
                          height: status === 'locked' ? '80px' : '84px',
                          borderRadius: '50%',
                          backgroundColor:
                            status === 'locked' ? '#E5E7EB' : tone.accent,
                          boxShadow:
                            status === 'locked'
                              ? '0 8px 0 #D1D5DB, inset 0 3px 0 rgba(255,255,255,0.5)'
                              : `0 10px 0 ${tone.edge}, inset 0 4px 0 rgba(255,255,255,0.35)`,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          position: 'relative',
                        }}
                      >
                        <span
                          style={{
                            width: status === 'locked' ? '58px' : '62px',
                            height: status === 'locked' ? '58px' : '62px',
                            borderRadius: '50%',
                            backgroundColor:
                              status === 'locked'
                                ? '#F3F4F6'
                                : 'var(--color-paper)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          <div
                            style={{
                              opacity: status === 'locked' ? 0.42 : 1,
                              filter: status === 'locked' ? 'grayscale(100%)' : 'none',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                            }}
                          >
                            <ObjectArt artId={node.artId} size={42} />
                          </div>
                        </span>
                      </span>
                    </button>

                    {/* Earned stars */}
                    {status === 'completed' && node.kind !== 'treasure' && stars > 0 && (
                      <div
                        aria-label={`${stars} stars`}
                        style={{
                          position: 'absolute',
                          bottom: '-14px',
                          left: '50%',
                          transform: 'translateX(-50%)',
                          display: 'flex',
                          gap: '2px',
                          background: 'var(--color-paper)',
                          padding: '2px 6px',
                          borderRadius: 'var(--radius-pill)',
                          boxShadow: 'var(--shadow-paper)',
                        }}
                      >
                        {[1, 2, 3].map((s) => (
                          <Star
                            key={s}
                            size={12}
                            fill={s <= stars ? 'var(--color-sun)' : 'transparent'}
                            color={s <= stars ? 'var(--color-mango)' : 'var(--color-locked-edge)'}
                          />
                        ))}
                      </div>
                    )}

                    {/* Lesson Ticket */}
                    {isSelected && (
                      <div
                        ref={ticketRef}
                        role="dialog"
                        aria-label={getDisplayText(node.title, profile.language)}
                        style={{
                          position: 'absolute',
                          top: '84px',
                          left: '50%',
                          transform: `translateX(calc(-50% - ${OFFSETS[i % OFFSETS.length] * 0.45}px))`,
                          width: 'min(296px, calc(100vw - 24px))',
                          zIndex: 60,
                        }}
                      >
                        <div
                          className="animate-pop"
                          style={{
                            background: 'var(--color-paper)',
                            borderRadius: 'var(--radius-lg)',
                            padding: '16px',
                            boxShadow: 'var(--shadow-card)',
                            border: '2px solid oklch(0.88 0.03 80)',
                          }}
                        >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '8px' }}>
                          <div>
                            <div style={{ fontSize: '12px', fontWeight: 800, color: 'var(--color-ink-soft)', textTransform: 'uppercase' }}>
                              {node.kind === 'treasure'
                                ? 'Treasure Trunk'
                                : node.kind === 'story'
                                ? 'Story'
                                : 'Lesson'}
                            </div>
                            <h3 style={{ margin: '2px 0 0', fontSize: '20px', fontWeight: 800 }}>
                              {getDisplayText(node.title, profile.language)}
                            </h3>
                          </div>
                          <div style={{ display: 'flex', gap: '4px' }}>
                            <button
                              type="button"
                              aria-label="Replay audio"
                              onClick={() =>
                                speakText(
                                  getSpeechText(node.title, profile.language),
                                  getSpeechLang(profile.language)
                                )
                              }
                              style={{
                                minWidth: '40px',
                                minHeight: '40px',
                                borderRadius: '50%',
                                background: 'var(--color-sun-soft)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                              }}
                            >
                              <Volume2 size={18} color="var(--color-primary)" />
                            </button>
                            <button
                              type="button"
                              aria-label="Close ticket"
                              onClick={() => setSelectedNode(null)}
                              style={{
                                minWidth: '40px',
                                minHeight: '40px',
                                borderRadius: '50%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                              }}
                            >
                              <X size={18} />
                            </button>
                          </div>
                        </div>

                        {status === 'locked' ? (
                          <p style={{ margin: '10px 0 0', fontSize: '14px', color: 'var(--color-ink-soft)', fontWeight: 600 }}>
                            Finish the stops before this one first.
                          </p>
                        ) : (
                          <div style={{ marginTop: '14px' }}>
                            {node.kind === 'treasure' && status === 'completed' ? (
                              <KidButton
                                variant="sun"
                                fullWidth
                                onClick={() => {
                                  setSelectedNode(null);
                                  onOpenStickers();
                                }}
                              >
                                See my sticker
                              </KidButton>
                            ) : (
                              <KidButton
                                variant="primary"
                                fullWidth
                                onClick={() => {
                                  setSelectedNode(null);
                                  onStartNode(node, street);
                                }}
                              >
                                {node.kind === 'treasure'
                                  ? 'Open the treasure'
                                  : status === 'completed'
                                  ? 'Play again'
                                  : 'Play'}
                              </KidButton>
                            )}
                          </div>
                        )}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
};
