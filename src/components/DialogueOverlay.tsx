import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import type { DialogueNode, GameSettings } from '../types/game';
import { PORTRAIT_ASSETS } from '../data/assets';
import { pickText } from '../data/localization';
import { audioEngine } from '../engine/audioEngine';

interface DialogueOverlayProps {
  dialogue: DialogueNode;
  settings: GameSettings;
  flags: string[];
  clues: string[];
  onChoose: (choiceId: string) => void;
  onClose: () => void;
}

export function DialogueOverlay({
  dialogue,
  settings,
  flags,
  clues,
  onChoose,
  onClose,
}: DialogueOverlayProps) {
  const { lang, spice, textSpeed, textSize, roboticTts } = settings;
  const fullText = pickText(dialogue.text, lang, spice);
  const [shown, setShown] = useState(textSpeed === 'instant' ? fullText.length : 0);

  useEffect(() => {
    if (textSpeed === 'instant') {
      setShown(fullText.length);
    } else {
      setShown(0);
      const stepMs = textSpeed === 'fast' ? 12 : textSpeed === 'slow' ? 42 : 22;
      const timer = window.setInterval(() => {
        setShown((prev) => {
          const next = prev + 1;
          if (next % 5 === 0 && next < fullText.length) audioEngine.playTalkBlip(430);
          if (next >= fullText.length) clearInterval(timer);
          return Math.min(fullText.length, next);
        });
      }, stepMs);
      return () => clearInterval(timer);
    }
    return undefined;
  }, [dialogue.id, fullText, textSpeed]);

  useEffect(() => {
    if (roboticTts) audioEngine.speakRobotic(fullText, lang);
  }, [dialogue.id, fullText, lang, roboticTts]);

  const choices = dialogue.choices.filter((c) => {
    if (c.requiresFlag && !flags.includes(c.requiresFlag)) return false;
    if (c.requiresClueId && !clues.includes(c.requiresClueId)) return false;
    return true;
  });

  return (
    <div className="fixed inset-0 z-40 flex items-end sm:items-center justify-center p-3 sm:p-6 bg-black/55 backdrop-blur-[2px]">
      <div className="parchment-panel rounded-3xl w-full max-w-2xl p-4 sm:p-6 relative animate-in fade-in zoom-in-95 duration-150">
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute top-3 right-3 p-1.5 rounded-full bg-[#2a1d15]/10 hover:bg-[#2a1d15]/25 text-[#2a1d15] cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-start gap-4">
          <img
            src={PORTRAIT_ASSETS[dialogue.portrait ?? 'bejgli']}
            alt={dialogue.speakerName[lang]}
            className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl border-[3px] border-[#2a1d15] shadow-md shrink-0 bg-[#3a261d]"
          />
          <div className="flex-1 min-w-0">
            <div className="font-storybook text-lg sm:text-xl font-extrabold text-[#a8322d]">
              {dialogue.speakerName[lang]}
            </div>
            <p
              onClick={() => setShown(fullText.length)}
              className={`mt-1.5 font-semibold text-[#2a1d15] leading-relaxed cursor-pointer ${
                textSize === 'lg' ? 'text-lg' : textSize === 'sm' ? 'text-sm' : 'text-base'
              }`}
            >
              {fullText.slice(0, shown)}
              {shown < fullText.length && <span className="animate-pulse">▌</span>}
            </p>
          </div>
        </div>

        <div className="mt-5 flex flex-col gap-2">
          {choices.map((c) => (
            <button
              key={c.id}
              onClick={() => onChoose(c.id)}
              className="w-full text-left rounded-xl px-4 py-2.5 bg-[#2d5a3c] hover:bg-[#3b754f] text-[#fff6df] border-2 border-[#2a1d15] font-bold text-sm shadow-[0_3px_0_#2a1d15] active:translate-y-0.5 transition-all cursor-pointer flex items-center justify-between"
            >
              <span>{c.label[lang]}</span>
              {c.isKindness && <span className="text-base ml-2">💛</span>}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
