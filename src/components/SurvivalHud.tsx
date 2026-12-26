import {
  CheckSquare,
  HelpCircle,
  Home,
  Map as MapIcon,
  Pin,
  Settings,
  Volume2,
  VolumeX,
} from 'lucide-react';
import type { ActiveRun, GameSettings, HeroDef } from '../types/game';
import { formatBudget, getKarmaBadge, SLOT_LABELS, UI_COPY } from '../data/localization';

interface SurvivalHudProps {
  run: ActiveRun;
  hero: HeroDef;
  settings: GameSettings;
  completedCount: number;
  clueCount: number;
  onMenu: () => void;
  onMap: () => void;
  onCorkboard: () => void;
  onChecklist: () => void;
  onHint: () => void;
  onSettings: () => void;
  onToggleMute: () => void;
}

function MeterPill({
  emoji,
  label,
  value,
  color,
}: {
  emoji: string;
  label: string;
  value: number;
  color: string;
}) {
  const pct = Math.max(0, Math.min(100, Math.round(value)));
  return (
    <div className="flex items-center gap-1.5 bg-[#1d1410]/85 border border-[#f2b14f]/25 rounded-lg px-2 py-1 min-w-[78px]">
      <span className="text-sm leading-none">{emoji}</span>
      <div className="flex-1 min-w-0">
        <div className="flex justify-between text-[10px] font-bold text-[#e8d6b8] leading-none mb-0.5">
          <span className="truncate">{label}</span>
          <span>{pct}%</span>
        </div>
        <div className="h-1.5 w-full bg-[#3a2a21] rounded-full overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-300"
            style={{ width: `${pct}%`, backgroundColor: pct < 25 ? '#e0483a' : color }}
          />
        </div>
      </div>
    </div>
  );
}

export function SurvivalHud({
  run,
  hero,
  settings,
  clueCount,
  onMenu,
  onMap,
  onCorkboard,
  onChecklist,
  onHint,
  onSettings,
  onToggleMute,
}: SurvivalHudProps) {
  const { lang, currency } = settings;
  const karma = getKarmaBadge(run.karma, lang);
  const doneTasks = hero.checklist.filter((c) => run.flags.includes(c.doneFlag)).length;
  const dateDisplay =
    run.day <= 16
      ? `Nov ${14 + run.day}`
      : run.day <= 47
        ? `Dec ${run.day - 16}`
        : 'Jan 1';

  return (
    <header className="w-full storybook-card rounded-2xl px-3 py-2 flex flex-wrap items-center justify-between gap-2">
      {/* Left: Menu & Meters */}
      <div className="flex flex-wrap items-center gap-1.5">
        <button
          onClick={onMenu}
          title={UI_COPY.backToMenu[lang]}
          className="flex items-center gap-1 bg-[#3a2920] hover:bg-[#4e372a] border border-[#f2b14f]/40 rounded-lg px-2.5 py-1.5 text-xs font-bold text-[#ffe6ad] cursor-pointer"
        >
          <Home className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">{UI_COPY.backToMenu[lang]}</span>
        </button>

        <div className="flex items-center gap-1 bg-[#1d1410]/90 border border-[#f2b14f]/30 rounded-lg px-2.5 py-1.5 text-xs font-bold text-[#ffd873]">
          <span>📅 {dateDisplay}</span>
          {settings.customDifficulty.timePressure >= 20 && (
            <span className="text-[11px] text-[#f4d4b0] ml-1">
              · {SLOT_LABELS[run.timeSlot][lang]} ({run.actionsLeft})
            </span>
          )}
        </div>

        {hero.startingStats.budget > 0 && (
          <div className="flex items-center gap-1 bg-[#1d1410]/90 border border-[#65c989]/35 rounded-lg px-2.5 py-1.5 text-xs font-extrabold text-[#9ef0b8]">
            <span>💰</span>
            <span>{formatBudget(run.budget, currency)}</span>
          </div>
        )}

        <MeterPill emoji="🧠" label={UI_COPY.sanity[lang]} value={run.sanity} color="#6dc0f5" />
        <MeterPill emoji="❤️" label={UI_COPY.harmony[lang]} value={run.harmony} color="#eb7065" />
        <MeterPill emoji="🎄" label={UI_COPY.spirit[lang]} value={run.spirit} color="#f2b14f" />

        <div
          className="hidden md:flex items-center gap-1 bg-[#1d1410]/85 border border-[#f2b14f]/25 rounded-lg px-2 py-1 text-[11px] font-bold text-[#f9e7c2]"
          title={UI_COPY.karma[lang]}
        >
          <span>{karma.emoji}</span>
          <span>{run.karma > 0 ? `+${run.karma}` : run.karma}</span>
        </div>
      </div>

      {/* Right: Utility Actions */}
      <div className="flex items-center gap-1.5">
        <button
          onClick={onChecklist}
          className="flex items-center gap-1 bg-[#2c4a38] hover:bg-[#386048] border border-[#68d38a]/40 rounded-lg px-2.5 py-1.5 text-xs font-bold text-[#e6ffec] cursor-pointer"
        >
          <CheckSquare className="w-3.5 h-3.5" />
          <span>{doneTasks}/{hero.checklist.length}</span>
        </button>

        <button
          onClick={onMap}
          className="flex items-center gap-1 bg-[#2f4161] hover:bg-[#3d547d] border border-[#6dc0f5]/40 rounded-lg px-2.5 py-1.5 text-xs font-bold text-[#e6f3ff] cursor-pointer"
        >
          <MapIcon className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">{UI_COPY.worldMap[lang]}</span>
        </button>

        <button
          onClick={onCorkboard}
          className="flex items-center gap-1 bg-[#5a2f2b] hover:bg-[#733c37] border border-[#f2b14f]/40 rounded-lg px-2.5 py-1.5 text-xs font-bold text-[#ffe9c2] cursor-pointer"
        >
          <Pin className="w-3.5 h-3.5" />
          <span>{clueCount}</span>
        </button>

        <button
          onClick={onHint}
          className="flex items-center gap-1 bg-[#7d5224] hover:bg-[#9c672d] border border-[#ffd859]/50 rounded-lg px-2.5 py-1.5 text-xs font-bold text-[#fff4d4] cursor-pointer"
        >
          <HelpCircle className="w-3.5 h-3.5" />
          <span className="hidden md:inline">{UI_COPY.hintBuddy[lang]}</span>
        </button>

        <button
          onClick={onToggleMute}
          aria-label="Toggle audio"
          className="p-1.5 bg-[#3a2920] hover:bg-[#4e372a] border border-[#f2b14f]/30 rounded-lg text-[#ffe6ad] cursor-pointer"
        >
          {settings.muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
        </button>

        <button
          onClick={onSettings}
          aria-label={UI_COPY.settings[lang]}
          className="p-1.5 bg-[#3a2920] hover:bg-[#4e372a] border border-[#f2b14f]/30 rounded-lg text-[#ffe6ad] cursor-pointer"
        >
          <Settings className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
}
