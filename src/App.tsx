import React, { useEffect, useMemo, useState } from 'react';
import { TopBar } from './components/TopBar';
import { NavTab, TabDock } from './components/TabDock';
import { CURRICULUM } from './content/curriculum';
import { GrownupsView } from './features/grownups/GrownupsView';
import { TimeUpScreen } from './features/grownups/TimeUpScreen';
import { LessonRunner } from './features/lessons/LessonRunner';
import { OnboardingFlow } from './features/onboarding/OnboardingFlow';
import { TreasureModal } from './features/rewards/TreasureModal';
import { WinScreen } from './features/rewards/WinScreen';
import { StickerBook } from './features/stickers/StickerBook';
import { ExploreHub } from './features/explore/ExploreHub';
import { StreetMap } from './features/street/StreetMap';
import {
  applyLessonCompletion,
  applyTreasureClaim,
  createEmptyProgress,
  getAgeBand,
  loadAppState,
  saveAppState,
} from './state/storage';
import { AppStorageState, ChildProfile, StreetData, StreetNode } from './types/app';

export const App: React.FC = () => {
  const [{ state, storageError }, setLoaded] = useState(() => loadAppState());
  const [saveError, setSaveError] = useState<string | null>(storageError);
  const [activeTab, setActiveTab] = useState<NavTab>('street');
  const [addingChild, setAddingChild] = useState(false);

  const [activeLesson, setActiveLesson] = useState<{
    node: StreetNode;
    street: StreetData;
  } | null>(null);
  const [lessonPaused, setLessonPaused] = useState(false);

  const [winState, setWinState] = useState<{
    stars: number;
    coinsEarned: number;
    reachedDailyGoalNow: boolean;
  } | null>(null);

  const [activeTreasure, setActiveTreasure] = useState<StreetNode | null>(null);

  const updateState = (updater: (prev: AppStorageState) => AppStorageState) => {
    setLoaded((prev) => {
      const next = updater(prev.state);
      const err = saveAppState(next);
      setSaveError(err);
      return { state: next, storageError: err };
    });
  };

  const activeProfile = useMemo(
    () => state.profiles.find((p) => p.id === state.activeProfileId) ?? null,
    [state.profiles, state.activeProfileId]
  );

  const activeProgress = useMemo(() => {
    if (!activeProfile) return null;
    return state.progressByProfile[activeProfile.id] ?? createEmptyProgress();
  }, [activeProfile, state.progressByProfile]);

  // Active play time tracker (street + unpaused lesson, only when tab is visible)
  useEffect(() => {
    if (!activeProfile || !activeProgress || addingChild) return;
    const isPlaying =
      (activeTab === 'street' && !winState && !activeTreasure) ||
      (Boolean(activeLesson) && !lessonPaused);

    if (!isPlaying) return;

    const interval = window.setInterval(() => {
      if (document.hidden) return;
      updateState((prev) => {
        const cur = prev.progressByProfile[activeProfile.id];
        if (!cur) return prev;
        return {
          ...prev,
          progressByProfile: {
            ...prev.progressByProfile,
            [activeProfile.id]: {
              ...cur,
              activeSecondsToday: cur.activeSecondsToday + 1,
            },
          },
        };
      });
    }, 1000);

    return () => window.clearInterval(interval);
  }, [activeProfile?.id, activeTab, activeLesson, lessonPaused, winState, activeTreasure, addingChild]);

  if (!activeProfile || !activeProgress || addingChild) {
    return (
      <OnboardingFlow
        initialConsent={state.guardianConsent}
        existingProfiles={state.profiles}
        startAtChildSetup={addingChild}
        onCancelAddChild={addingChild ? () => setAddingChild(false) : undefined}
        onSelectExisting={(profileId) => {
          updateState((prev) => ({ ...prev, activeProfileId: profileId }));
          setActiveTab('street');
        }}
        onComplete={(newProfile: ChildProfile, consentGiven: boolean) => {
          updateState((prev) => ({
            ...prev,
            guardianConsent: prev.guardianConsent || consentGiven,
            activeProfileId: newProfile.id,
            profiles: [...prev.profiles, newProfile],
            progressByProfile: {
              ...prev.progressByProfile,
              [newProfile.id]: createEmptyProgress(),
            },
          }));
          setAddingChild(false);
          setActiveTab('street');
        }}
      />
    );
  }

  // Check daily time limit
  const limitSeconds =
    (activeProfile.dailyLimitMinutes + activeProgress.extraMinutesGrantedToday) * 60;
  if (activeProgress.activeSecondsToday >= limitSeconds && activeTab !== 'grownups') {
    return (
      <TimeUpScreen
        profile={activeProfile}
        allProfiles={state.profiles}
        onSwitchProfile={(id) => {
          updateState((prev) => ({ ...prev, activeProfileId: id }));
          setActiveLesson(null);
          setWinState(null);
          setActiveTreasure(null);
        }}
        onGrantExtraTime={() => {
          updateState((prev) => ({
            ...prev,
            progressByProfile: {
              ...prev.progressByProfile,
              [activeProfile.id]: {
                ...activeProgress,
                extraMinutesGrantedToday: activeProgress.extraMinutesGrantedToday + 10,
              },
            },
          }));
        }}
      />
    );
  }

  if (winState) {
    return (
      <WinScreen
        stars={winState.stars}
        coinsEarned={winState.coinsEarned}
        reachedDailyGoalNow={winState.reachedDailyGoalNow}
        onContinue={() => setWinState(null)}
      />
    );
  }

  if (activeTreasure) {
    return (
      <TreasureModal
        stickerName={activeTreasure.stickerName?.en ?? 'Special Sticker'}
        stickerArtId={activeTreasure.artId === 'treasure' ? 'mango' : activeTreasure.artId}
        onClaim={() => {
          const stickerId = activeTreasure.stickerId ?? 'sticker-mango';
          updateState((prev) => {
            const { nextProgress } = applyTreasureClaim(
              activeProgress,
              activeTreasure.id,
              stickerId
            );
            return {
              ...prev,
              progressByProfile: {
                ...prev.progressByProfile,
                [activeProfile.id]: nextProgress,
              },
            };
          });
          setActiveTreasure(null);
        }}
      />
    );
  }

  if (activeLesson) {
    return (
      <LessonRunner
        node={activeLesson.node}
        street={activeLesson.street}
        profile={activeProfile}
        onPauseChange={setLessonPaused}
        onExit={() => setActiveLesson(null)}
        onComplete={(stars) => {
          const { nextProgress, coinsEarned, reachedDailyGoalNow } = applyLessonCompletion(
            activeProgress,
            activeLesson.node.id,
            stars
          );
          updateState((prev) => ({
            ...prev,
            progressByProfile: {
              ...prev.progressByProfile,
              [activeProfile.id]: nextProgress,
            },
          }));
          setActiveLesson(null);
          setWinState({ stars, coinsEarned, reachedDailyGoalNow });
        }}
      />
    );
  }

  const curriculum = CURRICULUM[getAgeBand(activeProfile.age)];

  return (
    <div className="app-frame">
      {saveError && (
        <div
          role="alert"
          style={{
            background: 'var(--color-sun-soft)',
            color: 'var(--color-sun-ink)',
            padding: '6px 12px',
            fontSize: '12px',
            fontWeight: 700,
            textAlign: 'center',
          }}
        >
          {saveError}
        </div>
      )}

      <TopBar
        profile={activeProfile}
        progress={activeProgress}
        onOpenGrownups={() => setActiveTab((t) => (t === 'grownups' ? 'street' : 'grownups'))}
      />

      {activeTab === 'street' && (
        <StreetMap
          curriculum={curriculum}
          profile={activeProfile}
          progress={activeProgress}
          onOpenStickers={() => setActiveTab('stickers')}
          onStartNode={(node, street) => {
            if (node.kind === 'treasure') {
              setActiveTreasure(node);
            } else {
              setActiveLesson({ node, street });
            }
          }}
        />
      )}

      {activeTab === 'stickers' && (
        <StickerBook profile={activeProfile} progress={activeProgress} />
      )}

      {activeTab === 'explore' && <ExploreHub profile={activeProfile} />}

      {activeTab === 'grownups' && (
        <GrownupsView
          profile={activeProfile}
          allProfiles={state.profiles}
          progress={activeProgress}
          onUpdateProfile={(updated) => {
            updateState((prev) => ({
              ...prev,
              profiles: prev.profiles.map((p) => (p.id === updated.id ? updated : p)),
            }));
          }}
          onSwitchProfile={(id) => {
            updateState((prev) => ({ ...prev, activeProfileId: id }));
            setActiveTab('street');
          }}
          onAddChild={() => setAddingChild(true)}
          onResetProgress={(id) => {
            updateState((prev) => ({
              ...prev,
              progressByProfile: {
                ...prev.progressByProfile,
                [id]: createEmptyProgress(),
              },
            }));
          }}
          onRemoveProfile={(id) => {
            updateState((prev) => {
              const remaining = prev.profiles.filter((p) => p.id !== id);
              const nextProgress = { ...prev.progressByProfile };
              delete nextProgress[id];
              return {
                ...prev,
                profiles: remaining,
                activeProfileId: remaining[0]?.id ?? null,
                progressByProfile: nextProgress,
              };
            });
          }}
        />
      )}

      <TabDock activeTab={activeTab} onSelectTab={setActiveTab} />
    </div>
  );
};
