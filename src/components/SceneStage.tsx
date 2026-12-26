import { useEffect, useRef, useState } from 'react';
import type { ActiveRun, GameSettings, HeroDef, HotspotDef, SceneDef, SceneId, Verb } from '../types/game';
import { PORTRAIT_ASSETS, SCENE_ASSETS } from '../data/assets';
import { PARODY_ADS, pickText, VERB_LABELS } from '../data/localization';
import { WORLD_LOCATIONS } from '../data/world';

interface SceneStageProps {
  hero: HeroDef;
  run: ActiveRun;
  scene: SceneDef;
  settings: GameSettings;
  selectedItemId: string | null;
  activeVerb: Verb;
  onSelectVerb: (v: Verb) => void;
  onInteract: (hotspot: HotspotDef, verb: Verb) => void;
  onTravel?: (sceneId: SceneId) => void;
}

const SCUMM_VERBS: Verb[] = ['LOOK', 'TALK', 'PICKUP', 'USE', 'GIVE', 'PUSH', 'PULL', 'OPEN', 'CLOSE'];
const COIN_VERBS: Verb[] = ['LOOK', 'PICKUP', 'TALK', 'USE'];

export function SceneStage({
  hero,
  run,
  scene,
  settings,
  selectedItemId,
  activeVerb,
  onSelectVerb,
  onInteract,
  onTravel,
}: SceneStageProps) {
  const { lang, spice, controlMode, highlightHotspots, reducedMotion } = settings;
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [coinTarget, setCoinTarget] = useState<{ hotspot: HotspotDef; x: number; y: number } | null>(null);
  const [hoveredLabel, setHoveredLabel] = useState<string | null>(null);
  const longPressTimer = useRef<number | null>(null);

  const isPowerOutage = hero.id === 'true_ending' && scene.sceneId === 'panel_staircase';
  const isOutdoorSnow =
    scene.sceneId === 'alsobejgli_square' ||
    scene.sceneId === 'felsobejgli_market' ||
    scene.sceneId === 'countryside_street' ||
    scene.sceneId === 'mav_travel';

  // Animated weather & fairy-lights Canvas overlay
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let raf = 0;
    const w = (canvas.width = 960);
    const h = (canvas.height = 540);
    const flakes = Array.from({ length: isOutdoorSnow ? 64 : 18 }, (_, i) => ({
      x: (i * 97) % w,
      y: (i * 61) % h,
      r: 1.5 + (i % 3) * 1.1,
      s: 0.45 + (i % 4) * 0.25,
      d: (i % 5) * 0.4,
    }));

    const render = (t: number) => {
      ctx.clearRect(0, 0, w, h);

      if (isPowerOutage) {
        const flicker = reducedMotion ? 0.56 : 0.52 + Math.sin(t * 0.008) * 0.04;
        const grad = ctx.createRadialGradient(w * 0.5, h * 0.62, 60, w * 0.5, h * 0.5, w * 0.62);
        grad.addColorStop(0, 'rgba(255, 198, 96, 0.28)');
        grad.addColorStop(0.45, 'rgba(24, 18, 22, 0.46)');
        grad.addColorStop(1, `rgba(8, 8, 16, ${flicker + 0.22})`);
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);
      }

      if (isOutdoorSnow || scene.sceneId === 'celestial_logistics') {
        ctx.fillStyle = scene.sceneId === 'celestial_logistics' ? 'rgba(255, 232, 148, 0.72)' : 'rgba(255, 255, 255, 0.72)';
        for (const f of flakes) {
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
          ctx.fill();
          if (!reducedMotion) {
            f.y += f.s;
            f.x += Math.sin(t * 0.001 + f.d) * 0.35;
            if (f.y > h) {
              f.y = -4;
              f.x = (f.x + 123) % w;
            }
          }
        }
      } else if (!isPowerOutage) {
        // Warm indoor floating dust/candle motes
        ctx.fillStyle = 'rgba(255, 224, 140, 0.36)';
        for (const f of flakes) {
          const alpha = 0.22 + 0.2 * Math.sin(t * 0.002 + f.d);
          ctx.globalAlpha = reducedMotion ? 0.25 : alpha;
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.r * 1.15, 0, Math.PI * 2);
          ctx.fill();
          if (!reducedMotion) {
            f.y -= f.s * 0.22;
            if (f.y < 0) f.y = h;
          }
        }
        ctx.globalAlpha = 1;
      }

      if (!reducedMotion) {
        raf = requestAnimationFrame(render);
      }
    };

    render(0);
    return () => cancelAnimationFrame(raf);
  }, [scene.sceneId, isOutdoorSnow, isPowerOutage, reducedMotion]);

  const visibleHotspots = scene.hotspots.filter((h) => {
    if (h.requiresFlag && !run.flags.includes(h.requiresFlag)) return false;
    if (h.hiddenWhenFlag && run.flags.includes(h.hiddenWhenFlag)) return false;
    return true;
  });

  const handleHotspotClick = (h: HotspotDef) => {
    if (controlMode === 'coin' && !selectedItemId) {
      setCoinTarget({ hotspot: h, x: h.x, y: h.y });
      return;
    }
    const verb: Verb =
      selectedItemId
        ? 'USE'
        : controlMode === 'scumm'
          ? activeVerb
          : h.defaultVerb ?? (h.dialogueId ? 'TALK' : h.pickupItemId ? 'PICKUP' : 'USE');
    onInteract(h, verb);
    setCoinTarget(null);
  };

  const selectedItem = selectedItemId ? hero.items[selectedItemId] : null;
  const tvAd = PARODY_ADS[run.tvAdIndex % PARODY_ADS.length];

  const sentencePreview =
    controlMode === 'scumm'
      ? `${VERB_LABELS[activeVerb][lang]} ${selectedItem ? selectedItem.name[lang] + ' → ' : ''}${hoveredLabel ?? '...'}`
      : selectedItem
        ? `${lang === 'hu' ? 'Használd' : 'Use'}: ${selectedItem.name[lang]} ${hoveredLabel ? `→ ${hoveredLabel}` : ''}`
        : hoveredLabel ?? scene.dateLabel[lang];

  return (
    <div className="w-full flex flex-col gap-2">
      {/* Main Storybook Scene Viewport */}
      <div
        className="relative w-full aspect-[16/9] max-h-[62vh] rounded-2xl overflow-hidden border-[3px] border-[#f2b14f]/50 shadow-2xl bg-[#1a1310] select-none"
        onClick={() => setCoinTarget(null)}
      >
        <img
          key={scene.sceneId}
          src={SCENE_ASSETS[scene.sceneId]}
          alt={scene.dateLabel[lang]}
          className="absolute inset-0 w-full h-full object-cover"
          draggable={false}
        />

        {/* Animated Canvas Overlay */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full pointer-events-none"
        />

        {/* Top Scene Badge */}
        <div className="absolute top-2 left-2 z-10 flex items-center gap-2 bg-[#1c1410]/85 border border-[#f2b14f]/45 backdrop-blur-sm rounded-xl px-2.5 py-1 text-[10px] sm:text-xs font-extrabold text-[#ffe7ad] shadow-lg max-w-[92%] truncate">
          <span className="truncate">{scene.dateLabel[lang]}</span>
          <span className="hidden sm:inline text-[#e8d5b3] font-semibold">· {scene.ambientText[lang]}</span>
        </div>

        {/* Running Home Alone / TV Gag Corner */}
        <div className="hidden md:flex absolute bottom-2.5 right-2.5 max-w-[300px] items-center gap-2 bg-[#1a1310]/85 border border-[#f2b14f]/35 rounded-xl px-3 py-1.5 text-[11px] font-semibold text-[#f5e3c1] backdrop-blur-sm">
          <span>📺</span>
          <span className="line-clamp-2">{pickText(scene.tvGag, lang, spice)}</span>
        </div>

        {/* Interactive Hotspots */}
        {visibleHotspots.map((h) => {
          const isShortCutReady =
            h.shortcutClueId &&
            run.flags &&
            h.shortcutSetFlag &&
            !run.flags.includes(h.shortcutSetFlag);
          const safeX = Math.max(14, Math.min(86, h.x));
          const safeY = Math.max(24, Math.min(84, h.y));
          return (
            <button
              key={h.id}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleHotspotClick(h);
              }}
              onContextMenu={(e) => {
                e.preventDefault();
                e.stopPropagation();
                onInteract(h, 'LOOK');
              }}
              onTouchStart={() => {
                longPressTimer.current = window.setTimeout(() => {
                  onInteract(h, 'LOOK');
                }, 550);
              }}
              onTouchEnd={() => {
                if (longPressTimer.current) clearTimeout(longPressTimer.current);
              }}
              onMouseEnter={() => setHoveredLabel(h.label[lang])}
              onMouseLeave={() => setHoveredLabel(null)}
              style={{
                left: `${safeX}%`,
                top: `${safeY}%`,
                transform: 'translate(-50%, -50%)',
              }}
              className={`absolute group flex flex-col items-center justify-center rounded-xl sm:rounded-2xl px-1.5 sm:px-2.5 py-1 sm:py-1.5 transition-all duration-200 cursor-pointer border-2 ${
                highlightHotspots
                  ? 'hotspot-pulse bg-[#241913]/82 border-[#ffd859]/85 hover:scale-110'
                  : 'bg-[#241913]/55 border-[#f2b14f]/35 hover:bg-[#241913]/88 hover:border-[#ffd859]'
              } ${selectedItemId ? 'ring-2 ring-[#68d38a]/70' : ''}`}
            >
              {h.portrait ? (
                <img
                  src={PORTRAIT_ASSETS[h.portrait]}
                  alt={h.label[lang]}
                  className="w-7 h-7 sm:w-10 sm:h-10 rounded-full object-cover border-2 border-[#ffd859] shadow"
                  draggable={false}
                />
              ) : (
                <span className="text-lg sm:text-2xl leading-none drop-shadow">{h.icon}</span>
              )}
              <span className="hidden sm:inline mt-0.5 text-[11px] font-extrabold text-[#fff4d4] whitespace-nowrap drop-shadow max-w-[165px] truncate">
                {h.label[lang]}
              </span>
              <span className="sm:hidden mt-0.5 text-[9px] font-extrabold text-[#fff4d4] whitespace-nowrap drop-shadow max-w-[78px] truncate">
                {h.label[lang]}
              </span>
              {isShortCutReady && h.shortcutClueId && (
                <span className="sr-only">Shortcut</span>
              )}
            </button>
          );
        })}

        {/* Radial Ornament Verb Coin Menu */}
        {controlMode === 'coin' && coinTarget && (
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              left: `${Math.min(82, Math.max(18, coinTarget.x))}%`,
              top: `${Math.min(76, Math.max(24, coinTarget.y))}%`,
              transform: 'translate(-50%, -50%)',
            }}
            className="absolute z-20 flex items-center gap-1.5 bg-[#231813]/95 border-[3px] border-[#ffd859] rounded-full px-3 py-2 shadow-2xl"
          >
            {COIN_VERBS.map((v) => (
              <button
                key={v}
                onClick={() => {
                  onInteract(coinTarget.hotspot, v);
                  setCoinTarget(null);
                }}
                className="flex flex-col items-center justify-center w-11 h-11 rounded-full bg-[#3a281f] hover:bg-[#a8322d] border border-[#f2b14f]/50 text-[#fff2cc] text-[10px] font-bold cursor-pointer transition-colors"
              >
                <span className="text-base leading-none">{VERB_LABELS[v].emoji}</span>
                <span>{VERB_LABELS[v][lang].slice(0, 5)}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Narrator / Log Line + Parody Ad Ticker */}
      <div className="storybook-card rounded-xl px-3.5 py-2.5 flex items-start gap-3">
        <img
          src={PORTRAIT_ASSETS[run.logSpeaker && run.logSpeaker !== 'system' ? run.logSpeaker : 'bejgli']}
          alt="Narrator"
          className="w-11 h-11 rounded-xl border-2 border-[#f2b14f]/70 shrink-0 object-cover bg-[#2a1d15]"
        />
        <div className="flex-1 min-w-0">
          <div
            className={`font-bold text-[#fff3d6] leading-snug ${
              settings.textSize === 'lg' ? 'text-base' : settings.textSize === 'sm' ? 'text-xs' : 'text-sm'
            }`}
          >
            {run.logMessage ?? pickText(scene.tvGag, lang, spice)}
          </div>
          <div className="mt-1 text-[11px] text-[#d8bd96]/90 flex items-center justify-between gap-2">
            <span className="truncate">{pickText(tvAd, lang, spice)}</span>
            <span className="hidden sm:inline text-[#f2b14f] font-bold whitespace-nowrap">{sentencePreview}</span>
          </div>
        </div>
      </div>

      {/* Quick-Travel Exit Bar */}
      {onTravel && scene.exits && scene.exits.length > 0 && (
        <div className="flex flex-wrap items-center gap-1.5 px-1">
          <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#d9bd93] mr-1">
            🚪 {lang === 'hu' ? 'Tovább:' : 'Go to:'}
          </span>
          {scene.exits
            .filter((exitId) => Boolean(hero.scenes[exitId]))
            .map((exitId) => {
              const loc = WORLD_LOCATIONS[exitId];
              return (
                <button
                  key={exitId}
                  onClick={() => onTravel(exitId)}
                  className="rounded-xl px-3 py-1 bg-[#2f4161]/90 hover:bg-[#3f5985] border border-[#6dc0f5]/40 text-xs font-bold text-[#e6f3ff] transition-colors cursor-pointer"
                >
                  → {loc.name[lang]}
                </button>
              );
            })}
        </div>
      )}

      {/* Classic 9-Verb SCUMM Bar (when selected in settings) */}
      {controlMode === 'scumm' && (
        <div className="storybook-card rounded-xl p-2 grid grid-cols-3 sm:grid-cols-9 gap-1.5">
          {SCUMM_VERBS.map((v) => (
            <button
              key={v}
              onClick={() => onSelectVerb(v)}
              className={`rounded-lg py-1.5 px-2 text-xs font-extrabold border transition-colors cursor-pointer ${
                activeVerb === v
                  ? 'bg-[#a8322d] border-[#ffd859] text-[#fff6db]'
                  : 'bg-[#2a1d15] border-[#f2b14f]/25 text-[#e6d0ae] hover:bg-[#3d2b20]'
              }`}
            >
              {VERB_LABELS[v].emoji} {VERB_LABELS[v][lang]}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
