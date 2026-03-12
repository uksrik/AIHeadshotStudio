import React from 'react';
import { HEADSHOT_STYLES } from '../constants';
import { HeadshotStyle } from '../types';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface StyleSelectorProps {
  selectedId?: string;
  onSelect: (style: HeadshotStyle) => void;
  disabled?: boolean;
}

export const StyleSelector: React.FC<StyleSelectorProps> = ({ selectedId, onSelect, disabled }) => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full" id="style-selector">
      {HEADSHOT_STYLES.map((style) => (
        <button
          key={style.id}
          onClick={() => onSelect(style)}
          disabled={disabled}
          className={cn(
            "group relative flex flex-col text-left rounded-xl overflow-hidden border transition-all",
            selectedId === style.id
              ? "border-emerald-500 ring-2 ring-emerald-500/20"
              : "border-gray-200 hover:border-gray-300",
            disabled && "opacity-50 cursor-not-allowed"
          )}
          id={`style-btn-${style.id}`}
        >
          <div className="aspect-square w-full overflow-hidden">
            <img
              src={style.previewUrl}
              alt={style.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="p-3 bg-white">
            <h3 className="text-sm font-semibold text-gray-900">{style.name}</h3>
            <p className="text-[10px] text-gray-500 line-clamp-1 mt-0.5">{style.description}</p>
          </div>
        </button>
      ))}
    </div>
  );
};
