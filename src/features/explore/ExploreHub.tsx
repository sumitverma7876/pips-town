import React, { useState } from 'react';
import { BookOpen, CheckCircle2, HelpCircle, Lightbulb, Sparkles, Volume2, XCircle } from 'lucide-react';
import { Pip } from '../../art/Pip';
import { ObjectArt } from '../../art/Objects';
import { KidButton } from '../../components/KidButton';
import {
  EXPLORE_FACT_CARDS,
  EXPLORE_QUIZZES,
  EXPLORE_STORIES,
} from '../../content/exploreContent';
import { ChildProfile } from '../../types/app';
import { getDisplayText, getSpeechLang, getSpeechText, speakText } from '../../utils/i18n';

interface ExploreHubProps {
  profile: ChildProfile;
}

type ExploreCategory = 'gk' | 'stories' | 'quiz';

export const ExploreHub: React.FC<ExploreHubProps> = ({ profile }) => {
  const [category, setCategory] = useState<ExploreCategory>('gk');
  const [storyPanelIdx, setStoryPanelIdx] = useState<Record<string, number>>({});
  const [storyGameMode, setStoryGameMode] = useState<Record<string, boolean>>({});
  const [storyAnswer, setStoryAnswer] = useState<Record<string, string | null>>({});
  const [quizIndex, setQuizIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);

  const currentQuiz = EXPLORE_QUIZZES[quizIndex];

  return (
    <div style={{ flex: 1, padding: '16px 14px 28px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
      {/* Hero Greeting Card (Learnly-inspired + Paper Mohalla) */}
      <div
        style={{
          background: 'linear-gradient(135deg, #FFF7DF 0%, #FFE8B3 100%)',
          borderRadius: '24px',
          padding: '16px 18px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '12px',
          boxShadow: '0 8px 24px oklch(0.25 0.06 265 / 0.08), inset 0 1px 0 rgba(255,255,255,0.8)',
          border: '2px solid oklch(0.88 0.12 88)',
        }}
      >
        <div style={{ flex: 1 }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '5px',
              background: '#fff',
              padding: '3px 10px',
              borderRadius: '999px',
              fontSize: '11px',
              fontWeight: 800,
              color: 'var(--color-primary)',
              marginBottom: '6px',
              boxShadow: '0 2px 6px rgba(0,0,0,0.05)',
            }}
          >
            <Sparkles size={12} /> Learn &amp; Grow Together
          </div>
          <h1 style={{ margin: '0 0 4px', fontSize: '22px', fontWeight: 800, lineHeight: 1.2 }}>
            Hi, {profile.name}!
          </h1>
          <p style={{ margin: 0, fontSize: '13px', fontWeight: 600, color: 'var(--color-ink-soft)', lineHeight: 1.35 }}>
            Pick a topic to explore real-world knowledge with your family.
          </p>
        </div>
        <Pip pose="hello" size={76} />
      </div>

      {/* Category Pills */}
      <div
        role="tablist"
        aria-label="Knowledge categories"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '8px',
          background: 'var(--color-paper)',
          padding: '6px',
          borderRadius: '18px',
          boxShadow: 'var(--shadow-paper)',
          border: '1.5px solid oklch(0.9 0.02 80)',
        }}
      >
        {(
          [
            { id: 'gk', label: 'GK Facts', icon: Lightbulb },
            { id: 'stories', label: 'Stories', icon: BookOpen },
            { id: 'quiz', label: 'Quick Quiz', icon: HelpCircle },
          ] as const
        ).map(({ id, label, icon: Icon }) => {
          const active = category === id;
          return (
            <button
              key={id}
              role="tab"
              aria-selected={active}
              type="button"
              onClick={() => setCategory(id)}
              style={{
                minHeight: '42px',
                borderRadius: '13px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '5px',
                fontWeight: 800,
                fontSize: '13px',
                background: active ? 'var(--color-primary)' : 'transparent',
                color: active ? '#fff' : 'var(--color-ink-soft)',
                boxShadow: active ? '0 3px 0 var(--color-primary-edge)' : 'none',
                transition: 'all 150ms ease',
              }}
            >
              <Icon size={15} />
              <span>{label}</span>
            </button>
          );
        })}
      </div>

      {/* General Knowledge Cards */}
      {category === 'gk' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {EXPLORE_FACT_CARDS.map((card, idx) => {
            const bgTints = ['#EBF5FB', '#EAFAF1', '#FEF9E7', '#FDEDEC'];
            const tint = bgTints[idx % bgTints.length];
            const title = getDisplayText(card.title, profile.language);
            const fact = getDisplayText(card.fact, profile.language);
            return (
              <article
                key={card.id}
                style={{
                  background: 'var(--color-paper)',
                  borderRadius: '22px',
                  padding: '16px',
                  boxShadow: '0 6px 20px oklch(0.25 0.06 265 / 0.07)',
                  border: '1.5px solid oklch(0.91 0.02 80)',
                  display: 'flex',
                  gap: '14px',
                  alignItems: 'flex-start',
                }}
              >
                <div
                  style={{
                    width: '60px',
                    height: '60px',
                    borderRadius: '18px',
                    background: tint,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <ObjectArt artId={card.artId} size={42} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
                    <h2 style={{ margin: 0, fontSize: '17px', fontWeight: 800 }}>{title}</h2>
                    <button
                      type="button"
                      aria-label={`Listen to ${title}`}
                      onClick={() =>
                        speakText(
                          `${getSpeechText(card.title, profile.language)}. ${getSpeechText(card.fact, profile.language)}`,
                          getSpeechLang(profile.language)
                        )
                      }
                      style={{
                        minWidth: '36px',
                        minHeight: '36px',
                        borderRadius: '50%',
                        background: 'var(--color-sun-soft)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      <Volume2 size={16} color="var(--color-primary)" />
                    </button>
                  </div>
                  <p style={{ margin: '6px 0 0', fontSize: '14px', color: 'var(--color-ink-soft)', lineHeight: 1.45, fontWeight: 600 }}>
                    {fact}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Stories */}
      {category === 'stories' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {EXPLORE_STORIES.map((story) => {
            const pIdx = storyPanelIdx[story.id] ?? 0;
            const panel = story.panels[pIdx];
            return (
              <article
                key={story.id}
                style={{
                  background: 'var(--color-paper)',
                  borderRadius: '24px',
                  padding: '18px',
                  boxShadow: '0 8px 24px oklch(0.25 0.06 265 / 0.08)',
                  border: '1.5px solid oklch(0.91 0.02 80)',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                  <h2 style={{ margin: 0, fontSize: '19px', fontWeight: 800 }}>
                    {getDisplayText(story.title, profile.language)}
                  </h2>
                  <span style={{ fontSize: '12px', fontWeight: 800, color: 'var(--color-primary)', background: 'var(--color-sun-soft)', padding: '3px 10px', borderRadius: '999px' }}>
                    {pIdx + 1} / {story.panels.length}
                  </span>
                </div>

                <div
                  style={{
                    background: 'var(--color-background)',
                    borderRadius: '18px',
                    padding: '18px 14px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '12px',
                    textAlign: 'center',
                    position: 'relative',
                  }}
                >
                  <button
                    type="button"
                    aria-label="Listen to story"
                    onClick={() =>
                      speakText(
                        getSpeechText(panel.text, profile.language),
                        getSpeechLang(profile.language)
                      )
                    }
                    style={{
                      position: 'absolute',
                      top: '10px',
                      right: '10px',
                      minWidth: '36px',
                      minHeight: '36px',
                      borderRadius: '50%',
                      background: 'var(--color-sun-soft)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Volume2 size={16} color="var(--color-primary)" />
                  </button>
                  <ObjectArt artId={panel.artId} size={68} />
                  <p style={{ margin: 0, fontSize: '15px', fontWeight: 700, lineHeight: 1.5 }}>
                    {getDisplayText(panel.text, profile.language)}
                  </p>
                </div>

                {storyGameMode[story.id] ? (
                  <div style={{ marginTop: '12px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <div style={{ fontWeight: 800, fontSize: '15px' }}>
                      {story.id === 'story-tiffin'
                        ? profile.language === 'hi'
                          ? 'कहानी का सवाल: क्या बाँटने से खुशी बढ़ती है?'
                          : 'Story Question: Does sharing make everyone happier?'
                        : profile.language === 'hi'
                        ? 'कहानी का सवाल: ईमानदारी क्यों ज़रूरी है?'
                        : 'Story Question: What should you do if you find a lost coin?'}
                    </div>
                    {[
                      {
                        id: 'a',
                        label:
                          story.id === 'story-tiffin'
                            ? profile.language === 'hi'
                              ? 'हाँ, बाँटने से दोस्ती बढ़ती है!'
                              : 'Yes, sharing brings smiles!'
                            : profile.language === 'hi'
                            ? 'मालिक को वापस करना चाहिए'
                            : 'Return it to the owner',
                        isCorrect: true,
                      },
                      {
                        id: 'b',
                        label:
                          story.id === 'story-tiffin'
                            ? profile.language === 'hi'
                              ? 'नहीं, कभी नहीं'
                              : 'No, never share'
                            : profile.language === 'hi'
                            ? 'चुपचाप रख लेना चाहिए'
                            : 'Keep it secretly',
                        isCorrect: false,
                      },
                    ].map((opt) => {
                      const picked = storyAnswer[story.id] === opt.id;
                      const show = storyAnswer[story.id] != null;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setStoryAnswer((prev) => ({ ...prev, [story.id]: opt.id }))}
                          style={{
                            padding: '10px 12px',
                            borderRadius: '12px',
                            fontWeight: 700,
                            fontSize: '14px',
                            textAlign: 'left',
                            background:
                              show && opt.isCorrect
                                ? 'var(--color-leaf-soft)'
                                : picked && !opt.isCorrect
                                ? 'var(--color-sun-soft)'
                                : 'var(--color-background)',
                            border: `2px solid ${
                              show && opt.isCorrect
                                ? 'var(--color-leaf)'
                                : picked && !opt.isCorrect
                                ? 'var(--color-mango)'
                                : 'var(--color-locked-edge)'
                            }`,
                          }}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                    <KidButton
                      variant="paper"
                      size="sm"
                      onClick={() => {
                        setStoryGameMode((prev) => ({ ...prev, [story.id]: false }));
                        setStoryAnswer((prev) => ({ ...prev, [story.id]: null }));
                        setStoryPanelIdx((prev) => ({ ...prev, [story.id]: 0 }));
                      }}
                    >
                      Read Story Again
                    </KidButton>
                  </div>
                ) : (
                  <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
                    <KidButton
                      variant="paper"
                      size="sm"
                      disabled={pIdx === 0}
                      onClick={() => setStoryPanelIdx((prev) => ({ ...prev, [story.id]: Math.max(0, pIdx - 1) }))}
                    >
                      Previous
                    </KidButton>
                    <KidButton
                      variant="primary"
                      size="sm"
                      fullWidth
                      onClick={() => {
                        if (pIdx + 1 < story.panels.length) {
                          setStoryPanelIdx((prev) => ({ ...prev, [story.id]: pIdx + 1 }));
                        } else {
                          setStoryGameMode((prev) => ({ ...prev, [story.id]: true }));
                        }
                      }}
                    >
                      {pIdx + 1 < story.panels.length ? 'Next Page' : 'Play Story Game!'}
                    </KidButton>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}

      {/* Quick Quiz */}
      {category === 'quiz' && currentQuiz && (
        <div
          style={{
            background: 'var(--color-paper)',
            borderRadius: '24px',
            padding: '18px',
            boxShadow: '0 8px 24px oklch(0.25 0.06 265 / 0.08)',
            border: '1.5px solid oklch(0.91 0.02 80)',
            display: 'flex',
            flexDirection: 'column',
            gap: '14px',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '12px', fontWeight: 800, color: 'var(--color-primary)', textTransform: 'uppercase' }}>
              Question {quizIndex + 1} of {EXPLORE_QUIZZES.length}
            </span>
            <button
              type="button"
              aria-label="Listen to question"
              onClick={() =>
                speakText(
                  getSpeechText(currentQuiz.question, profile.language),
                  getSpeechLang(profile.language)
                )
              }
              style={{
                minWidth: '36px',
                minHeight: '36px',
                borderRadius: '50%',
                background: 'var(--color-sun-soft)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Volume2 size={16} color="var(--color-primary)" />
            </button>
          </div>

          <h2 style={{ margin: 0, fontSize: '19px', fontWeight: 800, lineHeight: 1.35 }}>
            {getDisplayText(currentQuiz.question, profile.language)}
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {currentQuiz.options.map((opt) => {
              const isSelected = selectedOption === opt.id;
              const showResult = selectedOption !== null;
              let bg = 'var(--color-background)';
              let border = 'var(--color-locked-edge)';
              if (showResult && opt.isCorrect) {
                bg = 'var(--color-leaf-soft)';
                border = 'var(--color-leaf)';
              } else if (isSelected && !opt.isCorrect) {
                bg = 'var(--color-sun-soft)';
                border = 'var(--color-mango)';
              }

              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setSelectedOption(opt.id)}
                  style={{
                    padding: '12px 14px',
                    borderRadius: '14px',
                    background: bg,
                    border: `2px solid ${border}`,
                    fontWeight: 700,
                    fontSize: '15px',
                    textAlign: 'left',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <span>{getDisplayText(opt.label, profile.language)}</span>
                  {showResult && opt.isCorrect && <CheckCircle2 size={18} color="var(--color-leaf)" />}
                  {showResult && isSelected && !opt.isCorrect && <XCircle size={18} color="var(--color-mango)" />}
                </button>
              );
            })}
          </div>

          {selectedOption && (
            <div
              style={{
                background: 'var(--color-sun-soft)',
                padding: '12px',
                borderRadius: '14px',
                fontSize: '14px',
                fontWeight: 700,
                color: 'var(--color-sun-ink)',
              }}
            >
              {getDisplayText(currentQuiz.explanation, profile.language)}
            </div>
          )}

          <KidButton
            variant="primary"
            fullWidth
            onClick={() => {
              setSelectedOption(null);
              setQuizIndex((i) => (i + 1) % EXPLORE_QUIZZES.length);
            }}
          >
            Next Question
          </KidButton>
        </div>
      )}
    </div>
  );
};
