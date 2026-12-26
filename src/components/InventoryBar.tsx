import { useState } from 'react';
import type { GameSettings, HeroDef } from '../types/game';
import { pickText, UI_COPY } from '../data/localization';

interface InventoryBarProps {
  hero: HeroDef;
  inventory: string[];
  settings: GameSettings;
  selectedItemId: string | null;
  onSelectItem: (id: string | null) => void;
  onCombine: (itemA: string, itemB: string) => void;
  onInspect: (text: string) => void;
}

export function InventoryBar({
  hero,
  inventory,
  settings,
  selectedItemId,
  onSelectItem,
  onCombine,
  onInspect,
}: InventoryBarProps) {
  const { lang, spice } = settings;
  const [dragItemId, setDragItemId] = useState<string | null>(null);

  const handleClick = (itemId: string) => {
    if (!selectedItemId) {
      onSelectItem(itemId);
      const item = hero.items[itemId];
      if (item) onInspect(`${item.icon} ${item.name[lang]}: ${pickText(item.description, lang, spice)}`);
      return;
    }
    if (selectedItemId === itemId) {
      onSelectItem(null);
      return;
    }
    onCombine(selectedItemId, itemId);
    onSelectItem(null);
  };

  return (
    <div className="storybook-card rounded-2xl px-3 py-2 flex items-center gap-2 overflow-x-auto">
      <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#f2b14f] whitespace-nowrap pr-2 border-r border-[#f2b14f]/25">
        🎒 {UI_COPY.inventory[lang]}
      </div>

      {inventory.length === 0 ? (
        <span className="text-xs italic text-[#cbb495]">{UI_COPY.emptyInventory[lang]}</span>
      ) : (
        <div className="flex items-center gap-2">
          {inventory.map((id) => {
            const item = hero.items[id];
            if (!item) return null;
            const active = selectedItemId === id;
            return (
              <button
                key={id}
                draggable
                onDragStart={() => setDragItemId(id)}
                onDragOver={(e) => e.preventDefault()}
                onDrop={() => {
                  if (dragItemId && dragItemId !== id) {
                    onCombine(dragItemId, id);
                    onSelectItem(null);
                  }
                  setDragItemId(null);
                }}
                onClick={() => handleClick(id)}
                title={pickText(item.description, lang, spice)}
                className={`flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 border-2 text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                  active
                    ? 'bg-[#2d5a3c] border-[#ffd859] text-[#fff8df] scale-105 shadow-lg'
                    : 'bg-[#241913] border-[#f2b14f]/30 text-[#f3e1bf] hover:border-[#ffd859]/70'
                }`}
              >
                <span className="text-base leading-none">{item.icon}</span>
                <span>{item.name[lang]}</span>
              </button>
            );
          })}
        </div>
      )}

      {selectedItemId && (
        <button
          onClick={() => onSelectItem(null)}
          className="ml-auto text-[11px] font-bold text-[#ffd859] hover:underline whitespace-nowrap cursor-pointer"
        >
          ✕ {lang === 'hu' ? 'Mégse' : 'Cancel'}
        </button>
      )}
    </div>
  );
}
