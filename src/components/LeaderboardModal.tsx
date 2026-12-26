import { useEffect, useState } from 'react';
import { Trophy, X } from 'lucide-react';
import type { GameSettings, LeaderboardEntry } from '../types/game';
import { fetchLeaderboard, type LeaderboardCategory } from '../lib/cloudSync';
import { getKarmaBadge, UI_COPY } from '../data/localization';

interface LeaderboardModalProps {
  settings: GameSettings;
  onClose: () => void;
}

export function LeaderboardModal({ settings, onClose }: LeaderboardModalProps) {
  const { lang } = settings;
  const [category, setCategory] = useState<LeaderboardCategory>('overall');
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setErr(null);
    fetchLeaderboard(category)
      .then((list) => {
        if (active) setEntries(list);
      })
      .catch(() => {
        if (active) setErr(lang === 'hu' ? 'Jelenleg nem érhető el a ranglista.' : 'Leaderboard is temporarily unavailable.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => { active = false; };
  }, [category, lang]);

  const tabs: Array<{ id: LeaderboardCategory; hu: string; en: string }> = [
    { id: 'overall', hu: '🏆 Összpont', en: '🏆 Overall' },
    { id: 'sanity', hu: '🧠 Legnyugodtabb', en: '🧠 Highest Sanity' },
    { id: 'chaos', hu: '💥 Legnagyobb Káosz', en: '💥 Biggest Chaos' },
    { id: 'completionists', hu: '✨ Mind a 16', en: '✨ All-16 Club' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/70 backdrop-blur-sm">
      <div className="storybook-card rounded-3xl w-full max-w-2xl max-h-[86vh] overflow-y-auto p-5 sm:p-6 relative flex flex-col gap-4">
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute top-3 right-3 p-1.5 rounded-full bg-[#3a2920] hover:bg-[#573d2f] text-[#ffe6ad] cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <h2 className="font-storybook text-2xl font-extrabold text-[#ffe7a3] flex items-center gap-2">
          <Trophy className="w-6 h-6 text-[#ffd859]" /> {UI_COPY.leaderboard[lang]}
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setCategory(t.id)}
              className={`rounded-xl py-2 px-2 text-xs font-extrabold border cursor-pointer ${
                category === t.id ? 'bg-[#a8322d] border-[#ffd859] text-white' : 'bg-[#211713] border-[#f2b14f]/30 text-[#e8d5b3]'
              }`}
            >
              {t[lang]}
            </button>
          ))}
        </div>

        {loading && <div className="text-center text-sm text-[#e5cfa9] py-8">...</div>}
        {err && <div className="text-center text-sm text-[#ff9990] py-6">{err}</div>}
        {!loading && !err && entries.length === 0 && (
          <div className="text-center text-sm text-[#d8be98] py-8">
            {lang === 'hu'
              ? 'Még senki nem küldte be az eredményét — légy te az első bajnok!'
              : 'No scores posted yet — finish a hero story to claim #1!'}
          </div>
        )}

        {!loading && !err && entries.length > 0 && (
          <div className="flex flex-col gap-2">
            {entries.map((e, i) => {
              const badge = getKarmaBadge(e.karma, lang);
              const metric =
                category === 'sanity'
                  ? `${e.highestSanity}%`
                  : category === 'chaos'
                    ? `${e.biggestChaos}`
                    : category === 'completionists'
                      ? `${e.completedCount}/16${e.trueEndingUnlocked ? ' ✨' : ''}`
                      : `${e.overallScore.toLocaleString()} pts`;
              return (
                <div
                  key={e.ownerId}
                  className="flex items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 bg-[#1c1410] border border-[#f2b14f]/25"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="font-storybook text-lg font-extrabold text-[#ffd859] w-6 text-center">
                      {i + 1}
                    </span>
                    <div className="min-w-0">
                      <div className="font-bold text-sm text-[#fff4d4] truncate">{e.displayName}</div>
                      <div className="text-[11px] text-[#cbb495]">
                        {badge.emoji} {badge.label} · {e.spiceLevel} · {e.completedCount}/16
                      </div>
                    </div>
                  </div>
                  <div className="font-storybook text-base font-extrabold text-[#9ef0b8] whitespace-nowrap">
                    {metric}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
