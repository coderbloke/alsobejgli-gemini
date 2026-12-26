import { X } from 'lucide-react';
import type { GameSettings } from '../types/game';
import { HERO_MAP } from '../data/heroes';
import { CORKBOARD_CLUES } from '../data/world';
import { getHeroName, UI_COPY } from '../data/localization';

interface CorkboardModalProps {
  discoveredClues: string[];
  settings: GameSettings;
  onClose: () => void;
}

export function CorkboardModal({ discoveredClues, settings, onClose }: CorkboardModalProps) {
  const { lang } = settings;

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center p-3 sm:p-6 bg-black/65 backdrop-blur-sm">
      <div className="rounded-3xl w-full max-w-4xl max-h-[88vh] overflow-y-auto p-4 sm:p-6 relative border-4 border-[#5e3b23] bg-[#a87544] shadow-2xl">
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute top-3 right-3 p-1.5 rounded-full bg-[#2a1d15] hover:bg-[#473022] text-[#ffe6ad] cursor-pointer z-10"
        >
          <X className="w-5 h-5" />
        </button>

        <h2 className="font-storybook text-2xl font-extrabold text-[#fff4d4] drop-shadow mb-1">
          📌 {UI_COPY.corkboard[lang]} ({discoveredClues.length}/{CORKBOARD_CLUES.length})
        </h2>
        <p className="text-xs text-[#fff0d0] mb-4 drop-shadow">
          {lang === 'hu'
            ? 'Az egyik karakterrel talált nyomok piros fonallal rövidítéseket és bónuszokat nyitnak meg a többieknél!'
            : 'Clues pinned in one hero’s story unlock real red-string shortcuts and bonuses in other heroes’ stories!'}
        </p>

        {/* Visual Red-String Web */}
        <div className="relative w-full h-44 sm:h-52 rounded-2xl bg-[#8f5f34] border-2 border-[#4f3018] mb-4 overflow-hidden shadow-inner">
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            {CORKBOARD_CLUES.map((c, idx) => {
              const next = CORKBOARD_CLUES[(idx + 1) % CORKBOARD_CLUES.length];
              const bothFound = discoveredClues.includes(c.id) && discoveredClues.includes(next.id);
              return (
                <line
                  key={`line_${c.id}`}
                  x1={c.pinX}
                  y1={c.pinY}
                  x2={next.pinX}
                  y2={next.pinY}
                  stroke={bothFound ? '#ff3b30' : '#4a2a19'}
                  strokeWidth={bothFound ? 0.9 : 0.4}
                  opacity={bothFound ? 0.95 : 0.35}
                />
              );
            })}
          </svg>
          {CORKBOARD_CLUES.map((c) => {
            const found = discoveredClues.includes(c.id);
            return (
              <div
                key={`pin_${c.id}`}
                style={{ left: `${c.pinX}%`, top: `${c.pinY}%`, transform: 'translate(-50%, -50%)' }}
                title={found ? c.title[lang] : '???'}
                className={`absolute w-4 h-4 rounded-full border-2 border-[#2a1d15] shadow ${
                  found ? 'bg-[#ff453a] scale-110' : 'bg-[#6b5340]'
                }`}
              />
            );
          })}
        </div>

        {/* Clue Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {CORKBOARD_CLUES.map((c) => {
            const found = discoveredClues.includes(c.id);
            return (
              <div
                key={c.id}
                className={`rounded-xl p-3 border-2 shadow-md ${
                  found
                    ? 'bg-[#fbf1d6] border-[#2a1d15] text-[#2a1d15]'
                    : 'bg-[#7d522c]/80 border-[#4f3018] text-[#ecd8ba] opacity-75'
                }`}
              >
                <div className="flex items-center justify-between gap-1 text-[10px] font-extrabold uppercase mb-1">
                  <span className="truncate">
                    {HERO_MAP[c.fromHero] ? getHeroName(HERO_MAP[c.fromHero].names, settings.namingStyle, lang) : c.fromHero}
                    {' → '}
                    {HERO_MAP[c.toHero] ? getHeroName(HERO_MAP[c.toHero].names, settings.namingStyle, lang) : c.toHero}
                  </span>
                  <span className="shrink-0">{found ? '📌' : '🔒'}</span>
                </div>
                <div className="font-storybook font-extrabold text-sm">
                  {found ? c.title[lang] : '???'}
                </div>
                <p className="text-xs mt-1 leading-snug">
                  {found
                    ? c.detail[lang]
                    : lang === 'hu'
                      ? 'Fedezd fel a karakterek sztorijában!'
                      : 'Discover this secret inside the interlocking stories!'}
                </p>
                {found && (
                  <div className="mt-1.5 text-[11px] font-bold text-[#2d5a3c]">
                    ✨ {c.shortcutBonus[lang]}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
