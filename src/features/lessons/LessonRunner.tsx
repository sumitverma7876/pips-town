import React, { useEffect, useState } from 'react';
import { RotateCcw, Volume2, X } from 'lucide-react';
import { Pip } from '../../art/Pip';
import { ObjectArt } from '../../art/Objects';
import { KidButton } from '../../components/KidButton';
import {
  ChildProfile,
  Exercise,
  StreetData,
  StreetNode,
} from '../../types/app';
import { getDisplayText, getSpeechLang, getSpeechText, speakText, stopSpeech } from '../../utils/i18n';
import { playCorrectSound, playWrongSound } from '../../utils/sounds';
import { resolveStreetTone } from '../../utils/streetTone';

interface LessonRunnerProps {
  node: StreetNode;
  street: StreetData;
  profile: ChildProfile;
  onComplete: (stars: number) => void;
  onExit: () => void;
  onPauseChange?: (paused: boolean) => void;
}

export const LessonRunner: React.FC<LessonRunnerProps> = ({
  node,
  street,
  profile,
  onComplete,
  onExit,
  onPauseChange,
}) => {
  const tone = resolveStreetTone(street.tone);
  const exercises = node.exercises;
  const [exIndex, setExIndex] = useState(0);
  const [firstTryCorrectCount, setFirstTryCorrectCount] = useState(0);
  const [totalScoredCount, setTotalScoredCount] = useState(0);
  const [attemptsOnCurrent, setAttemptsOnCurrent] = useState(0);
  const [combo, setCombo] = useState(0);
  const [showPause, setShowPause] = useState(false);

  const [feedback, setFeedback] = useState<{
    kind: 'correct' | 'retry' | 'reveal';
    message: string;
  } | null>(null);

  // Exercise-specific states
  const [countedIndices, setCountedIndices] = useState<number[]>([]);
  const [selectedCoins, setSelectedCoins] = useState<number[]>([]);
  const [sortItemIndex, setSortItemIndex] = useState(0);
  const [testedPrices, setTestedPrices] = useState<number[]>([]);
  const [selectedBudgetIds, setSelectedBudgetIds] = useState<string[]>([]);
  const [storyPanelIndex, setStoryPanelIndex] = useState(0);
  const [storyQuestionIndex, setStoryQuestionIndex] = useState(0);
  const [inStoryQuestions, setInStoryQuestions] = useState(false);

  const currentEx: Exercise | undefined = exercises[exIndex];

  useEffect(() => {
    return () => stopSpeech();
  }, []);

  useEffect(() => {
    onPauseChange?.(showPause);
  }, [showPause, onPauseChange]);

  const resetExerciseLocalState = () => {
    setCountedIndices([]);
    setSelectedCoins([]);
    setSortItemIndex(0);
    setTestedPrices([]);
    setSelectedBudgetIds([]);
    setStoryPanelIndex(0);
    setStoryQuestionIndex(0);
    setInStoryQuestions(false);
    setAttemptsOnCurrent(0);
    setFeedback(null);
  };

  const advanceExercise = () => {
    stopSpeech();
    if (exIndex + 1 < exercises.length) {
      setExIndex((i) => i + 1);
      resetExerciseLocalState();
    } else {
      const scored = Math.max(1, totalScoredCount);
      const ratio = firstTryCorrectCount / scored;
      const stars = ratio === 1 ? 3 : ratio >= 0.6 ? 2 : 1;
      onComplete(stars);
    }
  };

  const recordAnswer = (isCorrect: boolean, explanation: string) => {
    if (feedback) return; // Prevent double submission

    if (isCorrect) {
      playCorrectSound();
      if (attemptsOnCurrent === 0) {
        setFirstTryCorrectCount((c) => c + 1);
      }
      setTotalScoredCount((t) => t + 1);
      const nextCombo = combo + 1;
      setCombo(nextCombo);
      setFeedback({
        kind: 'correct',
        message: nextCombo >= 2 ? `Great job! ${nextCombo} in a row!` : 'Well done!',
      });
    } else {
      playWrongSound();
      setCombo(0);
      const nextAttempts = attemptsOnCurrent + 1;
      setAttemptsOnCurrent(nextAttempts);
      if (nextAttempts >= 2) {
        setTotalScoredCount((t) => t + 1);
        setFeedback({
          kind: 'reveal',
          message: explanation,
        });
      } else {
        setFeedback({
          kind: 'retry',
          message: 'Try again! You can do it.',
        });
      }
    }
  };

  if (!currentEx) {
    return null;
  }

  const promptText =
    currentEx.type === 'story'
      ? inStoryQuestions
        ? getDisplayText(currentEx.questions[storyQuestionIndex].prompt, profile.language)
        : getDisplayText(currentEx.panels[storyPanelIndex].text, profile.language)
      : getDisplayText(currentEx.prompt, profile.language);

  const speechText =
    currentEx.type === 'story'
      ? inStoryQuestions
        ? getSpeechText(currentEx.questions[storyQuestionIndex].prompt, profile.language)
        : getSpeechText(currentEx.panels[storyPanelIndex].text, profile.language)
      : getSpeechText(currentEx.prompt, profile.language);

  // Auto-narrate each new question or story panel
  useEffect(() => {
    if (showPause || feedback) return;
    const timer = window.setTimeout(() => {
      speakText(speechText, getSpeechLang(profile.language));
    }, 150);
    return () => window.clearTimeout(timer);
  }, [exIndex, storyPanelIndex, storyQuestionIndex, inStoryQuestions, showPause, feedback, speechText, profile.language]);

  return (
    <div className="app-frame" style={{ background: 'var(--color-background)' }}>
      {/* Upper band matching originating street */}
      <div
        style={{
          backgroundColor: tone.ground,
          padding: '12px 14px 16px',
          borderBottom: `3px solid ${tone.accent}`,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px' }}>
          <button
            type="button"
            aria-label="Pause or leave lesson"
            onClick={() => setShowPause(true)}
            style={{
              minWidth: '44px',
              minHeight: '44px',
              borderRadius: '50%',
              background: 'var(--color-paper)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: 'var(--shadow-paper)',
            }}
          >
            <X size={20} />
          </button>

          {/* Festival bunting progress */}
          <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: '6px' }} aria-label={`Exercise ${exIndex + 1} of ${exercises.length}`}>
            {exercises.map((ex, i) => (
              <div
                key={ex.id}
                style={{
                  flex: 1,
                  height: '10px',
                  borderRadius: 'var(--radius-pill)',
                  background: i <= exIndex ? tone.accent : 'oklch(0.99 0.01 85 / 0.7)',
                  transition: 'background 200ms ease',
                }}
              />
            ))}
          </div>

          <span style={{ fontWeight: 800, fontSize: '14px', minWidth: '34px', textAlign: 'right' }}>
            {exIndex + 1}/{exercises.length}
          </span>
        </div>

        {/* Pip + speech card */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '12px' }}>
          <Pip pose={feedback?.kind === 'correct' ? 'cheering' : feedback?.kind === 'retry' ? 'thinking' : 'hello'} size={64} />
          <div
            style={{
              flex: 1,
              background: 'var(--color-paper)',
              borderRadius: 'var(--radius-lg)',
              padding: '10px 12px',
              boxShadow: 'var(--shadow-paper)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '8px',
            }}
          >
            <p style={{ margin: 0, fontSize: '17px', fontWeight: 700, lineHeight: 1.35 }}>
              {promptText}
            </p>
            <button
              type="button"
              aria-label="Replay prompt audio"
              onClick={() => speakText(speechText, getSpeechLang(profile.language))}
              style={{
                minWidth: '40px',
                minHeight: '40px',
                borderRadius: '50%',
                background: 'var(--color-sun-soft)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <Volume2 size={18} color="var(--color-primary)" />
            </button>
          </div>
        </div>

        {profile.showParentTips && currentEx.parentTip && (
          <div
            className="font-parent"
            style={{
              marginTop: '8px',
              background: 'var(--color-sun-soft)',
              color: 'var(--color-sun-ink)',
              padding: '6px 10px',
              borderRadius: 'var(--radius-sm)',
              fontSize: '13px',
              fontWeight: 600,
            }}
          >
            Tip: {getDisplayText(currentEx.parentTip, profile.language)}
          </div>
        )}
      </div>

      {/* Central activity */}
      <main style={{ flex: 1, padding: '18px 16px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        {currentEx.type === 'count' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'center',
                gap: '14px',
                background: 'var(--color-paper)',
                padding: '20px',
                borderRadius: 'var(--radius-lg)',
                boxShadow: 'var(--shadow-paper)',
              }}
            >
              {Array.from({ length: currentEx.targetCount }).map((_, idx) => {
                const order = countedIndices.indexOf(idx);
                const isCounted = order !== -1;
                return (
                  <button
                    key={idx}
                    type="button"
                    aria-label={`Object ${idx + 1}${isCounted ? `, counted ${order + 1}` : ''}`}
                    onClick={() => {
                      if (!isCounted && !feedback) {
                        setCountedIndices((prev) => [...prev, idx]);
                      }
                    }}
                    style={{
                      position: 'relative',
                      padding: '8px',
                      borderRadius: 'var(--radius-md)',
                      background: isCounted ? 'var(--color-leaf-soft)' : 'transparent',
                      border: `2px solid ${isCounted ? 'var(--color-leaf)' : 'transparent'}`,
                    }}
                  >
                    <ObjectArt artId={currentEx.objectId} size={56} />
                    {isCounted && (
                      <span
                        style={{
                          position: 'absolute',
                          top: '-6px',
                          right: '-6px',
                          width: '24px',
                          height: '24px',
                          borderRadius: '50%',
                          background: 'var(--color-leaf)',
                          color: '#fff',
                          fontWeight: 800,
                          fontSize: '14px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        {order + 1}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' }}>
              {currentEx.choices.map((num) => (
                <KidButton
                  key={num}
                  variant="paper"
                  size="lg"
                  disabled={Boolean(feedback)}
                  onClick={() =>
                    recordAnswer(
                      num === currentEx.targetCount,
                      `There are ${currentEx.targetCount} in total.`
                    )
                  }
                >
                  {num}
                </KidButton>
              ))}
            </div>
          </div>
        )}

        {currentEx.type === 'pick' && (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '12px' }}>
            {currentEx.options.map((opt) => (
              <button
                key={opt.id}
                type="button"
                disabled={Boolean(feedback)}
                onClick={() =>
                  recordAnswer(
                    opt.isCorrect,
                    getDisplayText(currentEx.explanation, profile.language)
                  )
                }
                style={{
                  background: 'var(--color-paper)',
                  border: '2px solid var(--color-locked-edge)',
                  boxShadow: '0 4px 0 var(--color-locked-edge)',
                  borderRadius: 'var(--radius-lg)',
                  padding: '14px 16px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '14px',
                  fontSize: '18px',
                  fontWeight: 800,
                  minHeight: '64px',
                }}
              >
                <ObjectArt artId={opt.artId} size={44} />
                <span>{getDisplayText(opt.label, profile.language)}</span>
              </button>
            ))}
          </div>
        )}

        {currentEx.type === 'pay' && (() => {
          const total = selectedCoins.reduce((sum, v) => sum + v, 0);
          return (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div
                style={{
                  background: 'var(--color-paper)',
                  borderRadius: 'var(--radius-lg)',
                  padding: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  boxShadow: 'var(--shadow-paper)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <ObjectArt artId={currentEx.itemArtId} size={52} />
                  <div>
                    <div style={{ fontWeight: 800, fontSize: '18px' }}>
                      {getDisplayText(currentEx.itemName, profile.language)}
                    </div>
                    <div style={{ color: 'var(--color-ink-soft)', fontWeight: 700 }}>
                      Price: ₹{currentEx.targetAmount}
                    </div>
                  </div>
                </div>
                <div
                  style={{
                    background: total === currentEx.targetAmount ? 'var(--color-leaf-soft)' : 'var(--color-sun-soft)',
                    padding: '8px 14px',
                    borderRadius: 'var(--radius-md)',
                    fontWeight: 800,
                    fontSize: '20px',
                  }}
                >
                  ₹{total}
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', flexWrap: 'wrap' }}>
                {currentEx.availableDenominations.map((denom) => (
                  <button
                    key={denom}
                    type="button"
                    aria-label={`Add ₹${denom}`}
                    disabled={Boolean(feedback)}
                    onClick={() => setSelectedCoins((prev) => [...prev, denom])}
                    style={{
                      background: 'var(--color-paper)',
                      border: '2px solid var(--color-locked-edge)',
                      borderRadius: 'var(--radius-lg)',
                      padding: '10px 14px',
                      boxShadow: '0 4px 0 var(--color-locked-edge)',
                    }}
                  >
                    <ObjectArt artId={denom >= 10 ? `note-${denom}` : `coin-${denom}`} size={52} />
                  </button>
                ))}
              </div>

              <div style={{ display: 'flex', gap: '10px' }}>
                <KidButton
                  variant="paper"
                  disabled={selectedCoins.length === 0 || Boolean(feedback)}
                  onClick={() => setSelectedCoins((prev) => prev.slice(0, -1))}
                >
                  <RotateCcw size={18} /> Undo
                </KidButton>
                <KidButton
                  variant="primary"
                  fullWidth
                  disabled={selectedCoins.length === 0 || Boolean(feedback)}
                  onClick={() =>
                    recordAnswer(
                      total === currentEx.targetAmount,
                      `Exact amount is ₹${currentEx.targetAmount}.`
                    )
                  }
                >
                  Check ₹{total}
                </KidButton>
              </div>
            </div>
          );
        })()}

        {currentEx.type === 'sort' && (() => {
          const item = currentEx.items[sortItemIndex];
          const handleSort = (bin: 'need' | 'want') => {
            if (feedback) return;
            const isCorrect = item.category === bin;
            if (isCorrect) {
              if (sortItemIndex + 1 < currentEx.items.length) {
                setSortItemIndex((i) => i + 1);
              } else {
                recordAnswer(true, getDisplayText(item.note, profile.language));
              }
            } else {
              recordAnswer(false, getDisplayText(item.note, profile.language));
            }
          };

          return (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
              <div
                style={{
                  background: 'var(--color-paper)',
                  borderRadius: 'var(--radius-lg)',
                  padding: '24px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '10px',
                  boxShadow: 'var(--shadow-paper)',
                }}
              >
                <ObjectArt artId={item.artId} size={72} />
                <div style={{ fontSize: '20px', fontWeight: 800 }}>
                  {getDisplayText(item.label, profile.language)}
                </div>
                <div style={{ fontSize: '13px', color: 'var(--color-ink-soft)', fontWeight: 700 }}>
                  Item {sortItemIndex + 1} of {currentEx.items.length}
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <KidButton variant="leaf" size="lg" disabled={Boolean(feedback)} onClick={() => handleSort('need')}>
                  {getDisplayText(currentEx.leftBin.label, profile.language)}
                </KidButton>
                <KidButton variant="sun" size="lg" disabled={Boolean(feedback)} onClick={() => handleSort('want')}>
                  {getDisplayText(currentEx.rightBin.label, profile.language)}
                </KidButton>
              </div>
            </div>
          );
        })()}

        {currentEx.type === 'sell' && (() => {
          const allTested = currentEx.options.every((o) => testedPrices.includes(o.price));
          return (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px' }}>
                {currentEx.options.map((opt) => {
                  const tested = testedPrices.includes(opt.price);
                  const revenue = opt.price * opt.customers;
                  const profit = (opt.price - opt.costPerUnit) * opt.customers;
                  return (
                    <button
                      key={opt.price}
                      type="button"
                      onClick={() => {
                        if (!tested) setTestedPrices((p) => [...p, opt.price]);
                      }}
                      style={{
                        background: tested ? 'var(--color-sun-soft)' : 'var(--color-paper)',
                        border: `2px solid ${tested ? 'var(--color-sign)' : 'var(--color-locked-edge)'}`,
                        borderRadius: 'var(--radius-md)',
                        padding: '10px 6px',
                        textAlign: 'center',
                      }}
                    >
                      <div style={{ fontWeight: 800, fontSize: '18px' }}>₹{opt.price}</div>
                      {tested ? (
                        <div style={{ fontSize: '12px', fontWeight: 700, marginTop: '4px', color: 'var(--color-sun-ink)' }}>
                          {opt.customers} buyers
                          <br />
                          Earned ₹{revenue}
                          <br />
                          Profit ₹{profit}
                        </div>
                      ) : (
                        <div style={{ fontSize: '12px', color: 'var(--color-primary)', fontWeight: 700, marginTop: '4px' }}>
                          Tap to test
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>

              {allTested && (
                <div style={{ background: 'var(--color-paper)', padding: '14px', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-paper)' }}>
                  <div style={{ fontWeight: 800, marginBottom: '10px' }}>
                    {getDisplayText(currentEx.question, profile.language)}
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px' }}>
                    {currentEx.options.map((opt) => (
                      <KidButton
                        key={opt.price}
                        variant="primary"
                        disabled={Boolean(feedback)}
                        onClick={() =>
                          recordAnswer(
                            opt.price === currentEx.bestPrice,
                            getDisplayText(currentEx.explanation, profile.language)
                          )
                        }
                      >
                        ₹{opt.price}
                      </KidButton>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })()}

        {currentEx.type === 'budget' && (() => {
          const totalSpent = currentEx.items
            .filter((i) => selectedBudgetIds.includes(i.id))
            .reduce((s, i) => s + i.price, 0);
          const count = selectedBudgetIds.length;
          const isValid = count === currentEx.requiredCount && totalSpent <= currentEx.budget;

          return (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  background: 'var(--color-paper)',
                  padding: '10px 14px',
                  borderRadius: 'var(--radius-md)',
                  fontWeight: 800,
                }}
              >
                <span>Items: {count}/{currentEx.requiredCount}</span>
                <span style={{ color: totalSpent > currentEx.budget ? 'var(--color-mango)' : 'var(--color-leaf)' }}>
                  Spent: ₹{totalSpent} / ₹{currentEx.budget}
                </span>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '8px' }}>
                {currentEx.items.map((item) => {
                  const selected = selectedBudgetIds.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      disabled={Boolean(feedback)}
                      onClick={() =>
                        setSelectedBudgetIds((prev) =>
                          prev.includes(item.id) ? prev.filter((id) => id !== item.id) : [...prev, item.id]
                        )
                      }
                      style={{
                        background: selected ? 'var(--color-sun-soft)' : 'var(--color-paper)',
                        border: `2px solid ${selected ? 'var(--color-primary)' : 'var(--color-locked-edge)'}`,
                        borderRadius: 'var(--radius-md)',
                        padding: '10px 14px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        fontWeight: 800,
                      }}
                    >
                      <span style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <ObjectArt artId={item.artId} size={36} />
                        {getDisplayText(item.label, profile.language)}
                      </span>
                      <span>₹{item.price}</span>
                    </button>
                  );
                })}
              </div>

              <KidButton
                variant="primary"
                fullWidth
                disabled={count === 0 || Boolean(feedback)}
                onClick={() =>
                  recordAnswer(
                    isValid,
                    `Pick ${currentEx.requiredCount} items with total ₹${currentEx.budget} or less.`
                  )
                }
              >
                Check Basket
              </KidButton>
            </div>
          );
        })()}

        {currentEx.type === 'story' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {!inStoryQuestions ? (
              <>
                <div
                  style={{
                    background: 'var(--color-paper)',
                    borderRadius: 'var(--radius-lg)',
                    padding: '24px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '14px',
                    boxShadow: 'var(--shadow-paper)',
                  }}
                >
                  <ObjectArt artId={currentEx.panels[storyPanelIndex].artId} size={88} />
                  <p style={{ margin: 0, fontSize: '18px', fontWeight: 700, textAlign: 'center', lineHeight: 1.45 }}>
                    {getDisplayText(currentEx.panels[storyPanelIndex].text, profile.language)}
                  </p>
                </div>
                <KidButton
                  variant="primary"
                  size="lg"
                  fullWidth
                  onClick={() => {
                    if (storyPanelIndex + 1 < currentEx.panels.length) {
                      setStoryPanelIndex((i) => i + 1);
                    } else {
                      setInStoryQuestions(true);
                    }
                  }}
                >
                  {storyPanelIndex + 1 < currentEx.panels.length ? 'Next' : 'Answer Questions'}
                </KidButton>
              </>
            ) : (
              <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '10px' }}>
                {currentEx.questions[storyQuestionIndex].options.map((opt) => (
                  <KidButton
                    key={opt.id}
                    variant="paper"
                    size="lg"
                    disabled={Boolean(feedback)}
                    onClick={() =>
                      recordAnswer(
                        opt.isCorrect,
                        getDisplayText(currentEx.questions[storyQuestionIndex].explanation, profile.language)
                      )
                    }
                  >
                    {getDisplayText(opt.label, profile.language)}
                  </KidButton>
                ))}
              </div>
            )}
          </div>
        )}
      </main>

      {/* Feedback sheet */}
      {feedback && (
        <div
          role="dialog"
          aria-live="polite"
          className="animate-fade-in"
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 60,
            background: 'oklch(0.25 0.06 265 / 0.25)',
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'center',
          }}
        >
          <div
            className="animate-slide-up"
            style={{
              width: '100%',
              maxWidth: '420px',
              background: feedback.kind === 'correct' ? 'var(--color-leaf-soft)' : 'var(--color-sun-soft)',
              borderTop: `4px solid ${feedback.kind === 'correct' ? 'var(--color-leaf)' : 'var(--color-mango)'}`,
              borderRadius: 'var(--radius-lg) var(--radius-lg) 0 0',
              padding: '20px',
              boxShadow: 'var(--shadow-card)',
            }}
          >
            <div style={{ fontSize: '20px', fontWeight: 800, marginBottom: '12px' }}>
              {feedback.message}
            </div>
            <KidButton
              variant={feedback.kind === 'correct' ? 'leaf' : 'primary'}
              size="lg"
              fullWidth
              onClick={() => {
                if (feedback.kind === 'retry') {
                  setFeedback(null);
                } else if (
                  currentEx.type === 'story' &&
                  inStoryQuestions &&
                  storyQuestionIndex + 1 < currentEx.questions.length
                ) {
                  setFeedback(null);
                  setAttemptsOnCurrent(0);
                  setStoryQuestionIndex((q) => q + 1);
                } else {
                  advanceExercise();
                }
              }}
            >
              {feedback.kind === 'retry' ? 'Try again' : 'Continue'}
            </KidButton>
          </div>
        </div>
      )}

      {/* Pause/Leave sheet */}
      {showPause && (
        <div
          role="dialog"
          aria-label="Lesson paused"
          className="animate-fade-in"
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
          <div
            className="animate-slide-up"
            style={{
              width: '100%',
              maxWidth: '340px',
              background: 'var(--color-paper)',
              borderRadius: 'var(--radius-lg)',
              padding: '20px',
              boxShadow: 'var(--shadow-card)',
              textAlign: 'center',
            }}
          >
            <h3 style={{ margin: '0 0 8px', fontSize: '22px', fontWeight: 800 }}>Take a break?</h3>
            <p style={{ margin: '0 0 18px', color: 'var(--color-ink-soft)', fontSize: '15px' }}>
              You can keep playing or go back to the street.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <KidButton variant="primary" fullWidth onClick={() => setShowPause(false)}>
                Resume
              </KidButton>
              <KidButton
                variant="paper"
                fullWidth
                onClick={() => {
                  stopSpeech();
                  onExit();
                }}
              >
                Leave lesson
              </KidButton>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
