import { useEffect, useState } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { X } from 'lucide-react';
import type {
  DifficultyPreset,
  GameSettings,
  HeroId,
  HotspotDef,
  SavePayload,
  SceneId,
  Verb,
} from './types/game';
import { getHeroById } from './data/heroes';
import { BEJGLI_QUIPS, pickText, UI_COPY } from './data/localization';
import {
  chooseDialogueOption,
  loadLocalSave,
  performCombine,
  performHotspotAction,
  persistLocalSave,
  setDifficultyPreset,
  startHeroRun,
  travelToScene,
} from './engine/gameReducer';
import { audioEngine } from './engine/audioEngine';
import { auth, getStandaloneUrl } from './lib/firebase';
import {
  loadProgressFromCloud,
  saveProgressToCloud,
  signInWithGooglePopup,
  signOutAccount,
  submitLeaderboardScore,
} from './lib/cloudSync';
import { TitleAndHeroSelect } from './components/TitleAndHeroSelect';
import { SurvivalHud } from './components/SurvivalHud';
import { SceneStage } from './components/SceneStage';
import { InventoryBar } from './components/InventoryBar';
import { DialogueOverlay } from './components/DialogueOverlay';
import { WorldMapModal } from './components/WorldMapModal';
import { CorkboardModal } from './components/CorkboardModal';
import { SettingsModal } from './components/SettingsModal';
import { ReportCardModal } from './components/ReportCardModal';
import { LeaderboardModal } from './components/LeaderboardModal';

export default function App() {
  const [save, setSave] = useState<SavePayload>(() => loadLocalSave());
  const [view, setView] = useState<'menu' | 'play'>('menu');
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);
  const [activeVerb, setActiveVerb] = useState<Verb>('LOOK');
  const [toast, setToast] = useState<{ kind: string; text: string } | null>(null);
  const [modal, setModal] = useState<null | 'map' | 'corkboard' | 'settings' | 'checklist' | 'leaderboard'>(null);
  const [user, setUser] = useState<User | null>(null);
  const [authFallbackUrl, setAuthFallbackUrl] = useState<string | null>(null);

  // Auto-save locally & keep audio synced
  useEffect(() => {
    persistLocalSave(save);
    audioEngine.configure({
      muted: save.settings.muted,
      musicVolume: save.settings.musicVolume,
      sfxVolume: save.settings.sfxVolume,
    });
  }, [save]);

  // Listen for optional Google Sign-In state (never fires saves read before sign-in!)
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (u) => {
      setUser(u);
      if (u) {
        try {
          const cloud = await loadProgressFromCloud(u.uid);
          if (cloud && cloud.updatedAt > save.updatedAt) {
            setSave(cloud);
            showToast('info', save.settings.lang === 'hu' ? 'Felhő mentés betöltve!' : 'Cloud save loaded!');
          }
        } catch {
          // silently stay on local save
        }
      }
    });
    return () => unsub();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const showToast = (kind: string, text: string) => {
    setToast({ kind, text });
    window.setTimeout(() => {
      setToast((prev) => (prev?.text === text ? null : prev));
    }, 3400);
  };

  const applyResult = (res: ReturnType<typeof performHotspotAction>) => {
    setSave(res.save);
    audioEngine.playSfx(res.sound);
    if (res.toast) showToast(res.toast.kind, res.toast.text);
  };

  const handleStartHero = (heroId: HeroId) => {
    audioEngine.startMusic();
    audioEngine.playSfx('door');
    setSave((prev) => startHeroRun(prev, heroId));
    setSelectedItemId(null);
    setView('play');
  };

  const handleContinue = () => {
    audioEngine.startMusic();
    setSelectedItemId(null);
    setView('play');
  };

  const handleInteract = (hotspot: HotspotDef, verb: Verb) => {
    const res = performHotspotAction(save, hotspot, verb, selectedItemId);
    applyResult(res);
    if (selectedItemId && (verb === 'USE' || verb === 'GIVE')) {
      setSelectedItemId(null);
    }
  };

  const handleCombine = (itemA: string, itemB: string) => {
    const res = performCombine(save, itemA, itemB);
    applyResult(res);
  };

  const handleChoice = (choiceId: string) => {
    const res = chooseDialogueOption(save, choiceId);
    applyResult(res);
  };

  const handleTravel = (sceneId: SceneId) => {
    const res = travelToScene(save, sceneId);
    applyResult(res);
    setSelectedItemId(null);
  };

  const handleHint = () => {
    if (!save.activeRun) return;
    const hero = getHeroById(save.activeRun.heroId);
    const { lang, spice } = save.settings;
    const quip = pickText(BEJGLI_QUIPS[save.activeRun.hintsUsed % BEJGLI_QUIPS.length], lang, spice);
    const hintText = `${pickText(hero.hint, lang, spice)} (${quip})`;
    audioEngine.playSfx('click');
    setSave((prev) =>
      prev.activeRun
        ? {
            ...prev,
            activeRun: {
              ...prev.activeRun,
              hintsUsed: prev.activeRun.hintsUsed + 1,
              logSpeaker: 'bejgli',
              logMessage: hintText,
            },
          }
        : prev
    );
  };

  const handleSignIn = async (): Promise<User | null> => {
    const res = await signInWithGooglePopup();
    if (res.ok) {
      setAuthFallbackUrl(null);
      setUser(res.user);
      await saveProgressToCloud(res.user.uid, save).catch(() => {});
      showToast('info', save.settings.lang === 'hu' ? 'Sikeres belépés & mentés!' : 'Signed in & saved!');
      return res.user;
    }
    if (res.needsBrowserFallback) {
      setAuthFallbackUrl(getStandaloneUrl());
    }
    return null;
  };

  const handleCloudSync = async () => {
    const activeUser = user ?? (await handleSignIn());
    if (!activeUser) return;
    await saveProgressToCloud(activeUser.uid, save);
    showToast('info', UI_COPY.saveSynced[save.settings.lang]);
  };

  const handlePostLeaderboard = async () => {
    const activeUser = user ?? (await handleSignIn());
    if (!activeUser) throw new Error('Sign in required');
    await saveProgressToCloud(activeUser.uid, save);
    await submitLeaderboardScore(activeUser.uid, save);
  };

  const handleUpdateSettings = (settings: GameSettings) => {
    setSave((prev) => ({ ...prev, settings, updatedAt: new Date().toISOString() }));
  };

  const handleUpdatePreset = (preset: DifficultyPreset) => {
    setSave((prev) => setDifficultyPreset(prev, preset));
  };

  const run = save.activeRun;
  const hero = run ? getHeroById(run.heroId) : null;
  const scene = run && hero ? hero.scenes[run.sceneId] : null;
  const activeDialogue = run && hero && run.activeDialogueId ? hero.dialogues[run.activeDialogueId] : null;
  const activeEnding =
    run && hero && run.activeEndingId
      ? hero.endings.find((e) => e.id === run.activeEndingId) ?? hero.endings[0]
      : null;

  return (
    <div className={save.settings.reducedMotion ? 'reduce-motion min-h-screen' : 'min-h-screen'}>
      {/* Floating Toast Notification */}
      {toast && (
        <div className="fixed top-4 right-4 z-[60] max-w-xs rounded-2xl px-4 py-2.5 bg-[#2d5a3c] border-2 border-[#ffd859] text-xs font-extrabold text-[#fff6df] shadow-2xl">
          {toast.text}
        </div>
      )}

      {view === 'menu' || !run || !hero || !scene ? (
        <TitleAndHeroSelect
          save={save}
          userEmail={user?.email ?? null}
          authBrowserFallbackUrl={authFallbackUrl}
          onStartHero={handleStartHero}
          onContinue={handleContinue}
          onToggleLang={() =>
            handleUpdateSettings({ ...save.settings, lang: save.settings.lang === 'hu' ? 'en' : 'hu' })
          }
          onOpenCorkboard={() => setModal('corkboard')}
          onOpenLeaderboard={() => setModal('leaderboard')}
          onOpenSettings={() => setModal('settings')}
          onSignIn={handleSignIn}
          onSignOut={async () => {
            await signOutAccount();
            setUser(null);
          }}
        />
      ) : (
        <main className="min-h-screen w-full max-w-6xl mx-auto px-2.5 sm:px-5 py-2.5 sm:py-4 flex flex-col gap-2.5">
          <SurvivalHud
            run={run}
            hero={hero}
            settings={save.settings}
            completedCount={save.completedHeroes.length}
            clueCount={save.corkboardClues.length}
            onMenu={() => setView('menu')}
            onMap={() => setModal('map')}
            onCorkboard={() => setModal('corkboard')}
            onChecklist={() => setModal('checklist')}
            onHint={handleHint}
            onSettings={() => setModal('settings')}
            onToggleMute={() => handleUpdateSettings({ ...save.settings, muted: !save.settings.muted })}
          />

          <SceneStage
            hero={hero}
            run={run}
            scene={scene}
            settings={save.settings}
            selectedItemId={selectedItemId}
            activeVerb={activeVerb}
            onSelectVerb={setActiveVerb}
            onInteract={handleInteract}
            onTravel={handleTravel}
          />

          <InventoryBar
            hero={hero}
            inventory={run.inventory}
            settings={save.settings}
            selectedItemId={selectedItemId}
            onSelectItem={setSelectedItemId}
            onCombine={handleCombine}
            onInspect={(text) =>
              setSave((prev) =>
                prev.activeRun
                  ? { ...prev, activeRun: { ...prev.activeRun, logSpeaker: 'bejgli', logMessage: text } }
                  : prev
              )
            }
          />

          {activeDialogue && (
            <DialogueOverlay
              dialogue={activeDialogue}
              settings={save.settings}
              flags={run.flags}
              clues={save.corkboardClues}
              onChoose={handleChoice}
              onClose={() =>
                setSave((prev) =>
                  prev.activeRun ? { ...prev, activeRun: { ...prev.activeRun, activeDialogueId: null } } : prev
                )
              }
            />
          )}

          {activeEnding && (
            <ReportCardModal
              save={save}
              hero={hero}
              ending={activeEnding}
              onPostLeaderboard={handlePostLeaderboard}
              onBackToHeroes={() => setView('menu')}
              onPlayNext={(id) => handleStartHero(id)}
            />
          )}

          {modal === 'map' && (
            <WorldMapModal
              hero={hero}
              currentSceneId={run.sceneId}
              settings={save.settings}
              onTravel={handleTravel}
              onClose={() => setModal(null)}
            />
          )}

          {modal === 'checklist' && (
            <div className="fixed inset-0 z-40 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
              <div className="parchment-panel rounded-3xl w-full max-w-md p-5 relative">
                <button
                  onClick={() => setModal(null)}
                  className="absolute top-3 right-3 p-1 rounded-full bg-[#2a1d15]/10 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
                <h2 className="font-storybook text-xl font-extrabold text-[#a8322d] mb-3">
                  📝 {UI_COPY.checklist[save.settings.lang]}
                </h2>
                <ul className="flex flex-col gap-2">
                  {hero.checklist.map((task) => {
                    const done = run.flags.includes(task.doneFlag);
                    return (
                      <li
                        key={task.id}
                        className={`rounded-xl px-3 py-2 border-2 text-sm font-bold flex items-center gap-2 ${
                          done ? 'bg-[#d9f2dd] border-[#2d5a3c] line-through text-[#2d5a3c]' : 'bg-white/70 border-[#2a1d15]/30'
                        }`}
                      >
                        <span>{done ? '✅' : '⬜'}</span>
                        <span>{task.label[save.settings.lang]}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          )}
        </main>
      )}

      {modal === 'corkboard' && (
        <CorkboardModal
          discoveredClues={save.corkboardClues}
          settings={save.settings}
          onClose={() => setModal(null)}
        />
      )}

      {modal === 'settings' && (
        <SettingsModal
          save={save}
          userEmail={user?.email ?? null}
          onUpdateSettings={handleUpdateSettings}
          onUpdatePreset={handleUpdatePreset}
          onUpdateDisplayName={(displayName) =>
            setSave((prev) => ({ ...prev, displayName, updatedAt: new Date().toISOString() }))
          }
          onImportSave={(imported) => setSave(imported)}
          onCloudSync={handleCloudSync}
          onClose={() => setModal(null)}
        />
      )}

      {modal === 'leaderboard' && (
        <LeaderboardModal settings={save.settings} onClose={() => setModal(null)} />
      )}
    </div>
  );
}
