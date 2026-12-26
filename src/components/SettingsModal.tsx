import { useState } from 'react';
import { Cloud, Download, Upload, X } from 'lucide-react';
import type {
  ControlMode,
  CustomDifficulty,
  DifficultyPreset,
  GameSettings,
  NamingStyle,
  SavePayload,
  Spice,
} from '../types/game';
import { DIFFICULTY_PRESETS, UI_COPY } from '../data/localization';
import { exportSaveCode, importSaveCode } from '../engine/gameReducer';

interface SettingsModalProps {
  save: SavePayload;
  userEmail: string | null;
  onUpdateSettings: (next: GameSettings) => void;
  onUpdatePreset: (preset: DifficultyPreset) => void;
  onUpdateDisplayName: (name: string) => void;
  onImportSave: (imported: SavePayload) => void;
  onCloudSync: () => void;
  onClose: () => void;
}

export function SettingsModal({
  save,
  userEmail,
  onUpdateSettings,
  onUpdatePreset,
  onUpdateDisplayName,
  onImportSave,
  onCloudSync,
  onClose,
}: SettingsModalProps) {
  const s = save.settings;
  const { lang } = s;
  const [codeText, setCodeText] = useState('');
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  const patch = (p: Partial<GameSettings>) => onUpdateSettings({ ...s, ...p });
  const patchCustom = (key: keyof CustomDifficulty, val: number) =>
    patch({ customDifficulty: { ...s.customDifficulty, [key]: val } });

  const handleExport = async () => {
    const code = exportSaveCode(save);
    setCodeText(code);
    try {
      await navigator.clipboard.writeText(code);
      setStatusMsg(lang === 'hu' ? 'Mentéskód vágólapra másolva!' : 'Save code copied to clipboard!');
    } catch {
      setStatusMsg(lang === 'hu' ? 'Mentéskód kész — másold ki alul!' : 'Save code ready below!');
    }
  };

  const handleImport = () => {
    const parsed = importSaveCode(codeText);
    if (!parsed) {
      setStatusMsg(lang === 'hu' ? 'Érvénytelen kód!' : 'Invalid save code!');
      return;
    }
    onImportSave(parsed);
    setStatusMsg(lang === 'hu' ? 'Mentés sikeresen betöltve!' : 'Save imported successfully!');
  };

  const customLabels: Array<{ key: keyof CustomDifficulty; hu: string; en: string }> = [
    { key: 'hints', hu: 'Tippek bősége', en: 'Hint Generosity' },
    { key: 'puzzleComplexity', hu: 'Fejtörők összetettsége', en: 'Puzzle Complexity' },
    { key: 'timePressure', hu: 'Időnyomás (Napszakok)', en: 'Time Pressure (Slots)' },
    { key: 'meterDrain', hu: 'Mutatók fogyása', en: 'Meter Drain Speed' },
    { key: 'npcPickiness', hu: 'Rokonok szigora', en: 'Relative Pickiness' },
    { key: 'disasterFrequency', hu: 'Véletlen káosz', en: 'Chaos Frequency' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/70 backdrop-blur-sm">
      <div className="storybook-card rounded-3xl w-full max-w-2xl max-h-[88vh] overflow-y-auto p-5 sm:p-6 relative flex flex-col gap-5">
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute top-3 right-3 p-1.5 rounded-full bg-[#3a2920] hover:bg-[#573d2f] text-[#ffe6ad] cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <h2 className="font-storybook text-2xl font-extrabold text-[#ffe7a3]">
          ⚙️ {UI_COPY.settings[lang]}
        </h2>

        {/* Display Name */}
        <label className="block">
          <span className="text-xs font-bold text-[#e5cfa9] uppercase">
            {lang === 'hu' ? 'Játékos név (Bizonyítvány & Ranglista)' : 'Display Name (Report Card & Leaderboard)'}
          </span>
          <input
            type="text"
            maxLength={40}
            value={save.displayName}
            onChange={(e) => onUpdateDisplayName(e.target.value)}
            className="mt-1 w-full rounded-xl px-3 py-2 bg-[#1c1410] border border-[#f2b14f]/40 text-sm text-[#fff4d4]"
          />
        </label>

        {/* Language & Currency */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <div className="text-xs font-bold text-[#e5cfa9] uppercase mb-1.5">{lang === 'hu' ? 'Nyelv' : 'Language'}</div>
            <div className="flex gap-2">
              {(['hu', 'en'] as const).map((l) => (
                <button
                  key={l}
                  onClick={() => patch({ lang: l })}
                  className={`flex-1 rounded-xl py-2 text-xs font-extrabold border cursor-pointer ${
                    s.lang === l ? 'bg-[#a8322d] border-[#ffd859] text-white' : 'bg-[#211713] border-[#f2b14f]/30 text-[#e8d5b3]'
                  }`}
                >
                  {l === 'hu' ? '🇭🇺 Magyar' : '🇬🇧 English'}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="text-xs font-bold text-[#e5cfa9] uppercase mb-1.5">{lang === 'hu' ? 'Pénznem' : 'Currency'}</div>
            <div className="flex gap-2">
              {(['HUF', 'EUR'] as const).map((c) => (
                <button
                  key={c}
                  onClick={() => patch({ currency: c })}
                  className={`flex-1 rounded-xl py-2 text-xs font-extrabold border cursor-pointer ${
                    s.currency === c ? 'bg-[#2d5a3c] border-[#ffd859] text-white' : 'bg-[#211713] border-[#f2b14f]/30 text-[#e8d5b3]'
                  }`}
                >
                  {c === 'HUF' ? 'Ft (HUF)' : '€ (EUR)'}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Spice / Tone Slider */}
        <div>
          <div className="text-xs font-bold text-[#e5cfa9] uppercase mb-1.5">
            {lang === 'hu' ? 'Humor / Fűszerezés' : 'Comedy Tone / Spice'}
          </div>
          <div className="grid grid-cols-3 gap-2">
            {([
              { id: 'cute', hu: '🥰 Cuki', en: '🥰 Cute' },
              { id: 'sarcastic', hu: '😏 Szarkasztikus', en: '😏 Sarcastic' },
              { id: 'savage', hu: '🔥 Vadóc', en: '🔥 Savage' },
            ] as Array<{ id: Spice; hu: string; en: string }>).map((opt) => (
              <button
                key={opt.id}
                onClick={() => patch({ spice: opt.id })}
                className={`rounded-xl py-2 text-xs font-extrabold border cursor-pointer ${
                  s.spice === opt.id ? 'bg-[#c46c2e] border-[#ffd859] text-white' : 'bg-[#211713] border-[#f2b14f]/30 text-[#e8d5b3]'
                }`}
              >
                {opt[lang]}
              </button>
            ))}
          </div>
        </div>

        {/* Control Mode */}
        <div>
          <div className="text-xs font-bold text-[#e5cfa9] uppercase mb-1.5">
            {lang === 'hu' ? 'Irányítási mód' : 'Point-and-Click Control Mode'}
          </div>
          <div className="grid grid-cols-3 gap-2">
            {([
              { id: 'smart', hu: '👆 Okos katt', en: '👆 Smart Tap' },
              { id: 'coin', hu: '🪙 Ige-érme', en: '🪙 Verb Coin' },
              { id: 'scumm', hu: '🕹️ 9-Ige sáv', en: '🕹️ 9-Verb Bar' },
            ] as Array<{ id: ControlMode; hu: string; en: string }>).map((opt) => (
              <button
                key={opt.id}
                onClick={() => patch({ controlMode: opt.id })}
                className={`rounded-xl py-2 text-xs font-extrabold border cursor-pointer ${
                  s.controlMode === opt.id ? 'bg-[#2f4161] border-[#ffd859] text-white' : 'bg-[#211713] border-[#f2b14f]/30 text-[#e8d5b3]'
                }`}
              >
                {opt[lang]}
              </button>
            ))}
          </div>
        </div>

        {/* Naming Style */}
        <div>
          <div className="text-xs font-bold text-[#e5cfa9] uppercase mb-1.5">
            {lang === 'hu' ? 'Névstílus' : 'Character Naming Style'}
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {([
              { id: 'role', hu: 'Szerep', en: 'Roles Only' },
              { id: 'realistic', hu: 'Magyar', en: 'Realistic' },
              { id: 'pun', hu: 'Vicces', en: 'Pun Names' },
              { id: 'english', hu: 'Angolos', en: 'Adapted EN' },
            ] as Array<{ id: NamingStyle; hu: string; en: string }>).map((opt) => (
              <button
                key={opt.id}
                onClick={() => patch({ namingStyle: opt.id })}
                className={`rounded-xl py-1.5 text-xs font-bold border cursor-pointer ${
                  s.namingStyle === opt.id ? 'bg-[#5a2f2b] border-[#ffd859] text-white' : 'bg-[#211713] border-[#f2b14f]/30 text-[#e8d5b3]'
                }`}
              >
                {opt[lang]}
              </button>
            ))}
          </div>
        </div>

        {/* Difficulty Presets + 6 Custom Sliders */}
        <div className="bg-[#1c1410]/70 rounded-2xl p-3.5 border border-[#f2b14f]/25">
          <div className="text-xs font-bold text-[#ffd873] uppercase mb-2">
            {lang === 'hu' ? 'Nehézségi előbeállítások' : 'Difficulty Presets'}
          </div>
          <div className="grid grid-cols-2 gap-2 mb-3">
            {(['relaxed', 'normal', 'hard', 'hungarian'] as DifficultyPreset[]).map((p) => (
              <button
                key={p}
                onClick={() => onUpdatePreset(p)}
                className={`rounded-xl p-2 text-left border cursor-pointer ${
                  s.difficulty === p ? 'bg-[#a8322d] border-[#ffd859] text-white' : 'bg-[#261b15] border-[#f2b14f]/25 text-[#e8d5b3]'
                }`}
              >
                <div className="text-xs font-extrabold">{DIFFICULTY_PRESETS[p].label[lang]}</div>
                <div className="text-[10px] opacity-85">{DIFFICULTY_PRESETS[p].desc[lang]}</div>
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {customLabels.map((item) => (
              <label key={item.key} className="block text-[11px] text-[#e5cfa9]">
                <div className="flex justify-between font-bold">
                  <span>{item[lang]}</span>
                  <span>{s.customDifficulty[item.key]}%</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={s.customDifficulty[item.key]}
                  onChange={(e) => patchCustom(item.key, Number(e.target.value))}
                  className="w-full accent-[#f2b14f]"
                />
              </label>
            ))}
          </div>
        </div>

        {/* Accessibility & Audio */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="flex flex-col gap-2">
            <label className="flex items-center justify-between bg-[#1c1410] rounded-xl px-3 py-2 cursor-pointer">
              <span>{lang === 'hu' ? 'Interaktív pontok kiemelése' : 'Highlight Hotspots'}</span>
              <input type="checkbox" checked={s.highlightHotspots} onChange={(e) => patch({ highlightHotspots: e.target.checked })} className="accent-[#f2b14f]" />
            </label>
            <label className="flex items-center justify-between bg-[#1c1410] rounded-xl px-3 py-2 cursor-pointer">
              <span>{lang === 'hu' ? 'Csökkentett mozgás' : 'Reduced Motion'}</span>
              <input type="checkbox" checked={s.reducedMotion} onChange={(e) => patch({ reducedMotion: e.target.checked })} className="accent-[#f2b14f]" />
            </label>
            <label className="flex items-center justify-between bg-[#1c1410] rounded-xl px-3 py-2 cursor-pointer">
              <span>{lang === 'hu' ? 'Robot-hang felolvasás (TTS)' : 'Robotic Voice (TTS)'}</span>
              <input type="checkbox" checked={s.roboticTts} onChange={(e) => patch({ roboticTts: e.target.checked })} className="accent-[#f2b14f]" />
            </label>
          </div>
          <div className="flex flex-col gap-2">
            <label className="bg-[#1c1410] rounded-xl px-3 py-2">
              <div className="flex justify-between font-bold mb-1">
                <span>{lang === 'hu' ? 'Zene' : 'Music'}</span>
                <span>{Math.round(s.musicVolume * 100)}%</span>
              </div>
              <input type="range" min={0} max={100} value={Math.round(s.musicVolume * 100)} onChange={(e) => patch({ musicVolume: Number(e.target.value) / 100 })} className="w-full accent-[#f2b14f]" />
            </label>
            <label className="bg-[#1c1410] rounded-xl px-3 py-2">
              <div className="flex justify-between font-bold mb-1">
                <span>{lang === 'hu' ? 'Effektek' : 'SFX'}</span>
                <span>{Math.round(s.sfxVolume * 100)}%</span>
              </div>
              <input type="range" min={0} max={100} value={Math.round(s.sfxVolume * 100)} onChange={(e) => patch({ sfxVolume: Number(e.target.value) / 100 })} className="w-full accent-[#f2b14f]" />
            </label>
            <label className="bg-[#1c1410] rounded-xl px-3 py-2 flex items-center justify-between">
              <span className="font-bold">{lang === 'hu' ? 'Szöveg sebesség' : 'Text Speed'}</span>
              <select
                value={s.textSpeed}
                onChange={(e) => patch({ textSpeed: e.target.value as GameSettings['textSpeed'] })}
                className="bg-[#2b1f19] text-[#ffe7ad] rounded px-2 py-0.5 text-xs border border-[#f2b14f]/30"
              >
                <option value="slow">{lang === 'hu' ? 'Lassú' : 'Slow'}</option>
                <option value="normal">{lang === 'hu' ? 'Normál' : 'Normal'}</option>
                <option value="fast">{lang === 'hu' ? 'Gyors' : 'Fast'}</option>
                <option value="instant">{lang === 'hu' ? 'Azonnali' : 'Instant'}</option>
              </select>
            </label>
          </div>
        </div>

        {/* Save Export / Import + Cloud Sync */}
        <div className="bg-[#1c1410]/70 rounded-2xl p-3.5 border border-[#f2b14f]/25 flex flex-col gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <button onClick={handleExport} className="flex items-center gap-1.5 rounded-xl px-3 py-1.5 bg-[#3a2920] hover:bg-[#4e372a] border border-[#f2b14f]/35 text-xs font-bold text-[#ffe7ad] cursor-pointer">
              <Download className="w-3.5 h-3.5" /> {UI_COPY.exportCode[lang]}
            </button>
            <button onClick={handleImport} className="flex items-center gap-1.5 rounded-xl px-3 py-1.5 bg-[#2d5a3c] hover:bg-[#3c7850] border border-[#ffd859]/35 text-xs font-bold text-[#fff4d4] cursor-pointer">
              <Upload className="w-3.5 h-3.5" /> {UI_COPY.importCode[lang]}
            </button>
            <button onClick={onCloudSync} className="flex items-center gap-1.5 rounded-xl px-3 py-1.5 bg-[#2f4161] hover:bg-[#3d547d] border border-[#6dc0f5]/45 text-xs font-bold text-[#e6f3ff] cursor-pointer ml-auto">
              <Cloud className="w-3.5 h-3.5" /> {userEmail ? (lang === 'hu' ? 'Felhő szinkron' : 'Sync Save') : UI_COPY.signIn[lang]}
            </button>
          </div>
          <textarea
            rows={2}
            value={codeText}
            onChange={(e) => setCodeText(e.target.value)}
            placeholder={lang === 'hu' ? 'Mentéskód export/import...' : 'Paste or generate backup save code...'}
            className="w-full rounded-xl p-2 bg-[#140e0b] border border-[#f2b14f]/25 text-[11px] font-mono text-[#e8d5b3]"
          />
          {statusMsg && <div className="text-xs font-bold text-[#68d38a]">{statusMsg}</div>}
        </div>
      </div>
    </div>
  );
}
