import { useEffect, useRef, useState } from 'react';
import { Download, Share2, Trophy, X } from 'lucide-react';
import type { EndingDef, HeroDef, SavePayload } from '../types/game';
import { HERO_MAP } from '../data/heroes';
import { getHeroName, getKarmaBadge, pickText, UI_COPY } from '../data/localization';
import { PORTRAIT_ASSETS } from '../data/assets';

interface ReportCardModalProps {
  save: SavePayload;
  hero: HeroDef;
  ending: EndingDef;
  onPostLeaderboard: () => Promise<void>;
  onBackToHeroes: () => void;
  onPlayNext: (heroId: HeroDef['id']) => void;
}

export function ReportCardModal({
  save,
  hero,
  ending,
  onPostLeaderboard,
  onBackToHeroes,
  onPlayNext,
}: ReportCardModalProps) {
  const { lang, spice, namingStyle } = save.settings;
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [posting, setPosting] = useState(false);
  const [postedMsg, setPostedMsg] = useState<string | null>(null);
  const badge = getKarmaBadge(save.karma, lang);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = (canvas.width = 900);
    const h = (canvas.height = 500);
    const bg = ctx.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, '#2a1c17');
    bg.addColorStop(0.55, '#3b2421');
    bg.addColorStop(1, '#1d3228');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = '#ffd859';
    ctx.lineWidth = 8;
    ctx.strokeRect(18, 18, w - 36, h - 36);

    ctx.fillStyle = '#ffe7a3';
    ctx.font = 'bold 42px Georgia, serif';
    ctx.fillText(UI_COPY.title[lang], 48, 86);

    ctx.fillStyle = '#f2b14f';
    ctx.font = 'bold 20px sans-serif';
    ctx.fillText(`${badge.emoji} ${badge.label} · ${save.displayName}`, 48, 126);

    ctx.fillStyle = '#fff5dc';
    ctx.font = 'bold 28px Georgia, serif';
    ctx.fillText(ending.title[lang], 48, 186);

    ctx.fillStyle = '#e5cfa9';
    ctx.font = '20px sans-serif';
    ctx.fillText(`${getHeroName(hero.names, namingStyle, lang)}`, 48, 224);

    // Stats strip
    const boxes = [
      { label: lang === 'hu' ? 'Összpont' : 'Total Score', val: save.totalScore.toLocaleString() },
      { label: lang === 'hu' ? 'Hősök' : 'Heroes', val: `${save.completedHeroes.length}/16` },
      { label: lang === 'hu' ? 'Max Nyugalom' : 'Peak Sanity', val: `${save.bestSanity}%` },
      { label: lang === 'hu' ? 'Káosz' : 'Chaos', val: String(save.biggestChaos) },
    ];
    boxes.forEach((b, i) => {
      const bx = 48 + i * 206;
      ctx.fillStyle = 'rgba(20,14,11,0.72)';
      ctx.fillRect(bx, 265, 190, 96);
      ctx.strokeStyle = '#f2b14f';
      ctx.lineWidth = 2;
      ctx.strokeRect(bx, 265, 190, 96);
      ctx.fillStyle = '#d9be98';
      ctx.font = 'bold 16px sans-serif';
      ctx.fillText(b.label, bx + 16, 298);
      ctx.fillStyle = '#ffd859';
      ctx.font = 'bold 30px Georgia, serif';
      ctx.fillText(b.val, bx + 16, 340);
    });

    ctx.fillStyle = '#f5e3c2';
    ctx.font = 'italic 20px Georgia, serif';
    ctx.fillText(`"${pickText(ending.bejgliNote, lang, spice).slice(0, 68)}"`, 48, 418);

    ctx.fillStyle = '#9ecfb0';
    ctx.font = 'bold 15px sans-serif';
    ctx.fillText('alsobejgli.cloud.run', 48, 456);
  }, [save, hero, ending, lang, spice, namingStyle, badge]);

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const a = document.createElement('a');
    a.href = canvas.toDataURL('image/png');
    a.download = `alsobejgli-report-${hero.id}.png`;
    a.click();
  };

  const handleShare = async () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    try {
      const blob = await new Promise<Blob | null>((res) => canvas.toBlob(res, 'image/png'));
      if (blob && navigator.share) {
        const file = new File([blob], 'alsobejgli-report.png', { type: 'image/png' });
        await navigator.share({
          title: UI_COPY.title[lang],
          text: `${ending.title[lang]} — ${save.totalScore} pts!`,
          files: [file],
        });
        return;
      }
    } catch {
      // fall through to download
    }
    handleDownload();
  };

  const handleSubmit = async () => {
    setPosting(true);
    setPostedMsg(null);
    try {
      await onPostLeaderboard();
      setPostedMsg(lang === 'hu' ? 'Felkerültél a ranglistára! 🎉' : 'Posted to the global leaderboard! 🎉');
    } catch {
      setPostedMsg(lang === 'hu' ? 'A beküldéshez lépj be Google-lel.' : 'Sign in with Google to post your score.');
    } finally {
      setPosting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/75 backdrop-blur-sm">
      <div className="storybook-card rounded-3xl w-full max-w-3xl max-h-[92vh] overflow-y-auto p-5 sm:p-6 relative flex flex-col gap-4">
        <button
          onClick={onBackToHeroes}
          aria-label="Close"
          className="absolute top-3 right-3 p-1.5 rounded-full bg-[#3a2920] hover:bg-[#573d2f] text-[#ffe6ad] cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-4">
          <img
            src={PORTRAIT_ASSETS[hero.id]}
            alt={getHeroName(hero.names, namingStyle, lang)}
            className="w-16 h-16 rounded-2xl border-2 border-[#ffd859]"
          />
          <div>
            <div className="text-xs font-extrabold uppercase tracking-wider text-[#f2b14f]">
              {ending.kind === 'heartwarming' ? '💛 HEARTWARMING' : ending.kind === 'secret' ? '✨ TRUE ENDING' : ending.kind === 'disaster' ? '💥 CHAOS ENDING' : '🎄 SURVIVED'}
            </div>
            <h2 className="font-storybook text-2xl sm:text-3xl font-extrabold text-[#ffe7a3]">
              {ending.title[lang]}
            </h2>
          </div>
        </div>

        <p className="text-sm text-[#f5e3c2] leading-relaxed">{pickText(ending.summary, lang, spice)}</p>
        <p className="text-xs italic text-[#ffd873]">🥐 {pickText(ending.bejgliNote, lang, spice)}</p>

        {/* Shareable PNG Canvas Preview */}
        <canvas
          ref={canvasRef}
          className="w-full rounded-2xl border-2 border-[#f2b14f]/45 shadow-xl"
        />

        <div className="flex flex-wrap gap-2">
          <button
            onClick={handleDownload}
            className="flex items-center gap-1.5 rounded-xl px-4 py-2 bg-[#3a2920] hover:bg-[#52392c] border border-[#f2b14f]/45 text-xs font-extrabold text-[#ffe7ad] cursor-pointer"
          >
            <Download className="w-4 h-4" /> {UI_COPY.downloadPng[lang]}
          </button>
          <button
            onClick={handleShare}
            className="flex items-center gap-1.5 rounded-xl px-4 py-2 bg-[#2f4161] hover:bg-[#3e5680] border border-[#6dc0f5]/45 text-xs font-extrabold text-[#e6f3ff] cursor-pointer"
          >
            <Share2 className="w-4 h-4" /> {UI_COPY.shareCard[lang]}
          </button>
          <button
            disabled={posting}
            onClick={handleSubmit}
            className="flex items-center gap-1.5 rounded-xl px-4 py-2 bg-[#2d5a3c] hover:bg-[#3c7850] border border-[#ffd859]/60 text-xs font-extrabold text-[#fff4d4] cursor-pointer disabled:opacity-60"
          >
            <Trophy className="w-4 h-4" /> {posting ? '...' : UI_COPY.submitScore[lang]}
          </button>
        </div>

        {postedMsg && <div className="text-xs font-bold text-[#68d38a]">{postedMsg}</div>}

        <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[#f2b14f]/20">
          <div className="flex flex-wrap gap-2">
            {ending.unlockHeroIds.map((nextId) => {
              const nextHero = HERO_MAP[nextId];
              return (
                <button
                  key={nextId}
                  onClick={() => onPlayNext(nextId)}
                  className="rounded-xl px-3 py-1.5 bg-[#a8322d] hover:bg-[#c43e38] border border-[#ffd859] text-xs font-extrabold text-white cursor-pointer"
                >
                  ▶ {lang === 'hu' ? 'Következő' : 'Play Next'}: {nextHero ? getHeroName(nextHero.names, namingStyle, lang) : nextId}
                </button>
              );
            })}
          </div>
          <button
            onClick={onBackToHeroes}
            className="rounded-xl px-4 py-1.5 bg-[#f2b14f] hover:bg-[#ffd075] text-[#2a1d15] text-xs font-extrabold cursor-pointer"
          >
            {UI_COPY.backToMenu[lang]}
          </button>
        </div>
      </div>
    </div>
  );
}
