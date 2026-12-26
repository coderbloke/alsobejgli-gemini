import { useState } from 'react';
import { Award, Lock, LogIn, LogOut, Pin, Play, Settings, Sparkles, Trophy } from 'lucide-react';
import type { HeroId, PlayableHeroId, SavePayload } from '../types/game';
import { PLAYABLE_HEROES, TRUE_ENDING_HERO } from '../data/heroes';
import { PORTRAIT_ASSETS } from '../data/assets';
import { getHeroName, getKarmaBadge, pickText, UI_COPY } from '../data/localization';
import { ACHIEVEMENTS } from '../data/world';

interface TitleAndHeroSelectProps {
  save: SavePayload;
  userEmail: string | null;
  authBrowserFallbackUrl: string | null;
  onStartHero: (heroId: HeroId) => void;
  onContinue: () => void;
  onToggleLang: () => void;
  onOpenCorkboard: () => void;
  onOpenLeaderboard: () => void;
  onOpenSettings: () => void;
  onSignIn: () => void;
  onSignOut: () => void;
}

export function TitleAndHeroSelect({
  save,
  userEmail,
  authBrowserFallbackUrl,
  onStartHero,
  onContinue,
  onToggleLang,
  onOpenCorkboard,
  onOpenLeaderboard,
  onOpenSettings,
  onSignIn,
  onSignOut,
}: TitleAndHeroSelectProps) {
  const { lang, spice, namingStyle } = save.settings;
  const [showTrophies, setShowTrophies] = useState(false);
  const completedCount = save.completedHeroes.length;
  const all16Done = completedCount >= 16;
  const badge = getKarmaBadge(save.karma, lang);

  return (
    <div className="min-h-screen w-full max-w-6xl mx-auto px-3 sm:px-6 py-5 flex flex-col gap-5">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          <button
            onClick={onToggleLang}
            className="rounded-xl px-2.5 sm:px-3 py-1.5 bg-[#3a281f] hover:bg-[#4e372a] border border-[#f2b14f]/45 text-xs font-extrabold text-[#ffe7ad] whitespace-nowrap cursor-pointer"
          >
            {lang === 'hu' ? '🇭🇺 HU / EN' : '🇬🇧 EN / HU'}
          </button>
          <button
            onClick={onOpenCorkboard}
            className="flex items-center gap-1.5 rounded-xl px-2.5 sm:px-3 py-1.5 bg-[#5a2f2b] hover:bg-[#733c37] border border-[#f2b14f]/40 text-xs font-bold text-[#ffe9c2] whitespace-nowrap cursor-pointer"
          >
            <Pin className="w-3.5 h-3.5 shrink-0" />
            <span>{UI_COPY.corkboard[lang]} ({save.corkboardClues.length}/16)</span>
          </button>
          <button
            onClick={onOpenLeaderboard}
            className="flex items-center gap-1.5 rounded-xl px-2.5 sm:px-3 py-1.5 bg-[#2d5a3c] hover:bg-[#3a734d] border border-[#ffd859]/40 text-xs font-bold text-[#fff4d4] whitespace-nowrap cursor-pointer"
          >
            <Trophy className="w-3.5 h-3.5 shrink-0" />
            <span>{UI_COPY.leaderboard[lang]}</span>
          </button>
          <button
            onClick={onOpenSettings}
            className="flex items-center gap-1.5 rounded-xl px-2.5 sm:px-3 py-1.5 bg-[#2f4161] hover:bg-[#3d547d] border border-[#6dc0f5]/40 text-xs font-bold text-[#e6f3ff] whitespace-nowrap cursor-pointer"
          >
            <Settings className="w-3.5 h-3.5 shrink-0" />
            <span>{UI_COPY.settings[lang]}</span>
          </button>
        </div>

        <div className="flex items-center gap-2">
          {userEmail ? (
            <button
              onClick={onSignOut}
              className="flex items-center gap-1.5 rounded-xl px-3 py-1.5 bg-[#241913] border border-[#f2b14f]/35 text-xs font-bold text-[#ffe7ad] cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="max-w-[140px] truncate">{userEmail}</span>
            </button>
          ) : (
            <button
              onClick={onSignIn}
              className="flex items-center gap-1.5 rounded-xl px-3 py-1.5 bg-[#f2b14f] hover:bg-[#ffd075] text-[#2a1d15] text-xs font-extrabold cursor-pointer shadow"
            >
              <LogIn className="w-3.5 h-3.5" />
              <span>{UI_COPY.signIn[lang]}</span>
            </button>
          )}
        </div>
      </div>

      {authBrowserFallbackUrl && (
        <div className="rounded-xl px-4 py-2 bg-[#5a2f2b] border border-[#ffd859]/50 text-xs text-[#fff4d4] flex items-center justify-between gap-2">
          <span>{lang === 'hu' ? 'A bejelentkezéshez nyisd meg külön ablakban:' : 'Open in a full browser tab to sign in:'}</span>
          <a href={authBrowserFallbackUrl} target="_blank" rel="noopener noreferrer" className="underline font-bold text-[#ffd859]">
            Open in Browser to Sign In
          </a>
        </div>
      )}

      {/* Hero Banner */}
      <section className="storybook-card rounded-3xl overflow-hidden relative">
        <img
          src="/assets/scenes/panel_living.jpg"
          alt="Alsóbejgli"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
        <div className="relative p-5 sm:p-8 flex flex-col md:flex-row items-center gap-6">
          <img
            src={PORTRAIT_ASSETS.bejgli}
            alt="Cursed Bejgli"
            className="w-24 h-24 sm:w-32 sm:h-32 rounded-3xl border-4 border-[#ffd859] shadow-2xl shrink-0"
          />
          <div className="flex-1 text-center md:text-left">
            <div className="inline-flex items-center gap-2 bg-[#a8322d]/90 border border-[#ffd859]/50 rounded-full px-3 py-0.5 text-[11px] font-extrabold text-[#fff4d4] mb-2">
              <span>{badge.emoji} {badge.label}</span>
              <span>· {completedCount}/16</span>
              <span>· {save.totalScore.toLocaleString()} pts</span>
            </div>
            <h1 className="font-storybook text-3xl sm:text-5xl font-extrabold text-[#ffe7a3] drop-shadow-md leading-tight">
              {UI_COPY.title[lang]}
            </h1>
            <p className="mt-2 text-sm sm:text-base text-[#f5e3c2] max-w-2xl">
              {UI_COPY.subtitle[lang]}
            </p>
            <div className="mt-4 flex flex-wrap justify-center md:justify-start gap-2.5">
              {save.activeRun && !save.activeRun.activeEndingId && (
                <button
                  onClick={onContinue}
                  className="flex items-center gap-2 rounded-2xl px-5 py-2.5 bg-[#2d5a3c] hover:bg-[#3c7850] border-2 border-[#ffd859] text-[#fff6df] font-extrabold text-sm shadow-lg cursor-pointer"
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>{UI_COPY.continue[lang]}</span>
                </button>
              )}
              <button
                onClick={onOpenSettings}
                className="rounded-2xl px-4 py-2.5 bg-[#3a281f]/90 hover:bg-[#52392c] border border-[#f2b14f]/50 text-[#ffe7ad] font-bold text-sm cursor-pointer"
              >
                {lang === 'hu' ? 'Stílus' : 'Tone'}: {spice.toUpperCase()} · {save.settings.controlMode.toUpperCase()}
              </button>
              <button
                onClick={() => setShowTrophies((v) => !v)}
                className="flex items-center gap-1.5 rounded-2xl px-4 py-2.5 bg-[#5c3f1c]/90 hover:bg-[#785224] border border-[#ffd859]/50 text-[#fff4d4] font-bold text-sm cursor-pointer"
              >
                <Award className="w-4 h-4 text-[#ffd859]" />
                <span>{lang === 'hu' ? 'Jelvények' : 'Badges'}: {save.achievements.length}/{ACHIEVEMENTS.length}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Collapsible Achievements Trophy Shelf */}
      {showTrophies && (
        <section className="storybook-card rounded-2xl p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
          {ACHIEVEMENTS.map((a) => {
            const earned = save.achievements.includes(a.id);
            return (
              <div
                key={a.id}
                className={`rounded-xl p-2.5 border text-left transition-all ${
                  earned
                    ? 'bg-[#2d4a35]/85 border-[#ffd859]/70 text-[#fff5da]'
                    : 'bg-[#1c1410]/70 border-[#f2b14f]/20 text-[#9c8770] opacity-70'
                }`}
              >
                <div className="text-lg leading-none mb-1">{earned ? a.icon : '🔒'}</div>
                <div className="font-storybook text-xs font-extrabold">{a.title[lang]}</div>
                <div className="text-[11px] leading-snug mt-0.5">{a.desc[lang]}</div>
              </div>
            );
          })}
        </section>
      )}

      {/* True Ending Card (Unlocks after all 16) */}
      <button
        onClick={() => all16Done && onStartHero('true_ending')}
        disabled={!all16Done}
        className={`w-full rounded-2xl p-4 border-2 flex items-center gap-4 text-left transition-all ${
          all16Done
            ? 'bg-gradient-to-r from-[#5a2f2b] via-[#7a4b1f] to-[#2d5a3c] border-[#ffd859] shadow-xl cursor-pointer hover:scale-[1.01]'
            : 'bg-[#211813]/80 border-[#f2b14f]/25 opacity-80 cursor-not-allowed'
        }`}
      >
        <div className="w-14 h-14 rounded-2xl bg-[#1b1410] border-2 border-[#ffd859]/70 flex items-center justify-center shrink-0">
          {all16Done ? <Sparkles className="w-7 h-7 text-[#ffd859]" /> : <Lock className="w-6 h-6 text-[#b89f7c]" />}
        </div>
        <div className="flex-1 min-w-0">
          <div className="font-storybook text-lg font-extrabold text-[#ffe7a3]">
            {getHeroName(TRUE_ENDING_HERO.names, namingStyle, lang)}
          </div>
          <p className="text-xs text-[#ecd6b0]">
            {all16Done
              ? pickText(TRUE_ENDING_HERO.tagline, lang, spice)
              : `${TRUE_ENDING_HERO.unlockedByHint[lang]} (${completedCount}/16)`}
          </p>
        </div>
        <span className="text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-[#1b1410]/70 text-[#ffd859]">
          {save.trueEndingCompleted ? `✓ ${UI_COPY.completed[lang]}` : all16Done ? UI_COPY.play[lang] : `${completedCount}/16`}
        </span>
      </button>

      {/* 16 Playable Heroes Grid */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 pb-8">
        {PLAYABLE_HEROES.map((hero) => {
          const id = hero.id as PlayableHeroId;
          const unlocked = save.unlockedHeroes.includes(id);
          const done = save.completedHeroes.includes(id);
          return (
            <button
              key={hero.id}
              onClick={() => unlocked && onStartHero(hero.id)}
              disabled={!unlocked}
              className={`storybook-card rounded-2xl p-3.5 text-left flex flex-col gap-2.5 transition-all relative overflow-hidden ${
                unlocked
                  ? 'hover:-translate-y-0.5 hover:border-[#ffd859] cursor-pointer'
                  : 'opacity-65 cursor-not-allowed grayscale-[65%]'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="relative shrink-0">
                  <img
                    src={PORTRAIT_ASSETS[hero.id]}
                    alt={getHeroName(hero.names, namingStyle, lang)}
                    className={`w-14 h-14 rounded-2xl border-2 object-cover ${
                      done ? 'border-[#68d38a]' : unlocked ? 'border-[#ffd859]' : 'border-[#6b5a4b]'
                    }`}
                  />
                  {!unlocked && (
                    <div className="absolute inset-0 bg-black/55 rounded-2xl flex items-center justify-center">
                      <Lock className="w-5 h-5 text-[#e6d0ae]" />
                    </div>
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] font-extrabold text-[#f2b14f]">#{hero.order}</span>
                    {done && <span className="text-[10px] font-extrabold text-[#68d38a]">✓ {UI_COPY.completed[lang]}</span>}
                    {hero.isStarter && !done && (
                      <span className="text-[10px] font-extrabold text-[#6dc0f5]">
                        {lang === 'hu' ? 'KEZDŐ' : 'STARTER'}
                      </span>
                    )}
                  </div>
                  <h3 className="font-storybook text-sm font-extrabold text-[#fff2d4] truncate">
                    {getHeroName(hero.names, namingStyle, lang)}
                  </h3>
                </div>
              </div>

              <p className="text-xs text-[#e5cfa9] line-clamp-2 leading-snug">
                {unlocked
                  ? pickText(hero.tagline, lang, spice)
                  : `🔒 ${hero.unlockedByHint[lang]}`}
              </p>

              <div className="mt-auto flex items-center justify-between text-[11px] font-bold pt-1 border-t border-[#f2b14f]/15">
                <span className="uppercase text-[#c9ad85]">{hero.town}</span>
                <span style={{ color: unlocked ? '#ffd859' : '#9c866d' }}>
                  {unlocked ? `${UI_COPY.play[lang]} →` : UI_COPY.locked[lang]}
                </span>
              </div>
            </button>
          );
        })}
      </section>
    </div>
  );
}
