import { X } from 'lucide-react';
import type { GameSettings, HeroDef, SceneId } from '../types/game';
import { WORLD_LOCATIONS } from '../data/world';
import { pickText, UI_COPY } from '../data/localization';

interface WorldMapModalProps {
  hero: HeroDef;
  currentSceneId: SceneId;
  settings: GameSettings;
  onTravel: (sceneId: SceneId) => void;
  onClose: () => void;
}

export function WorldMapModal({
  hero,
  currentSceneId,
  settings,
  onTravel,
  onClose,
}: WorldMapModalProps) {
  const { lang, spice } = settings;
  const heroScenes = Object.keys(hero.scenes) as SceneId[];

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center p-3 sm:p-6 bg-black/65 backdrop-blur-sm">
      <div className="storybook-card rounded-3xl w-full max-w-4xl p-4 sm:p-6 relative">
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute top-3 right-3 p-1.5 rounded-full bg-[#3a2920] hover:bg-[#573d2f] text-[#ffe6ad] cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <h2 className="font-storybook text-2xl font-extrabold text-[#ffe7a3] mb-1">
          🗺️ {UI_COPY.worldMap[lang]} — Alsóbejgli ↔ Felsőbejgli
        </h2>
        <p className="text-xs text-[#e5cfa9] mb-4">
          {lang === 'hu'
            ? 'Kattints egy kiemelt helyszínre az utazáshoz!'
            : 'Tap any highlighted location in this storyline to travel there!'}
        </p>

        <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden border-2 border-[#f2b14f]/45 bg-gradient-to-br from-[#23324d] via-[#2b3f5e] to-[#23382c]">
          {/* Decorative Tram 42 & MÁV lines */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path d="M22,56 Q46,52 66,56" fill="none" stroke="#ffd859" strokeWidth="0.9" strokeDasharray="2 1.5" />
            <path d="M22,56 Q34,70 42,78" fill="none" stroke="#d9843b" strokeWidth="0.8" strokeDasharray="1.5 1.5" />
            <path d="M46,52 L50,16" fill="none" stroke="#9cd6ff" strokeWidth="0.6" strokeDasharray="1 1.5" />
            <text x="16" y="18" fill="#ffe7a3" fontSize="3.4" fontWeight="bold">ALSÓBEJGLI</text>
            <text x="64" y="18" fill="#ffe7a3" fontSize="3.4" fontWeight="bold">FELSŐBEJGLI</text>
            <text x="41" y="94" fill="#d9f0c7" fontSize="3.2" fontWeight="bold">COUNTRYSIDE</text>
          </svg>

          {(Object.keys(WORLD_LOCATIONS) as SceneId[]).map((id) => {
            const loc = WORLD_LOCATIONS[id];
            const available = heroScenes.includes(id);
            const active = id === currentSceneId;
            return (
              <button
                key={id}
                disabled={!available}
                onClick={() => {
                  onTravel(id);
                  onClose();
                }}
                style={{ left: `${loc.mapX}%`, top: `${loc.mapY}%`, transform: 'translate(-50%, -50%)' }}
                title={pickText(loc.shortDesc, lang, spice)}
                className={`absolute rounded-xl px-2.5 py-1.5 text-[10px] sm:text-xs font-extrabold border-2 transition-all whitespace-nowrap ${
                  active
                    ? 'bg-[#a8322d] border-[#ffd859] text-[#fff6df] scale-110 z-10 shadow-xl'
                    : available
                      ? 'bg-[#2d5a3c] hover:bg-[#3f7d53] border-[#ffd859]/80 text-[#fff6df] cursor-pointer hover:scale-105'
                      : 'bg-[#1e1714]/70 border-[#8f7960]/30 text-[#9c8770] cursor-not-allowed'
                }`}
              >
                {active ? '📍 ' : available ? '🎄 ' : '· '}
                {loc.name[lang]}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
