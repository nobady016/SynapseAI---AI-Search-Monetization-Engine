import React from 'react';
import { Headphones, Plane, Briefcase, Pill, Camera, ShoppingBag, Sparkles } from 'lucide-react';

interface SearchPresetsProps {
  onSelectQuery: (query: string) => void;
  currentQuery: string;
}

const PRESETS = [
  {
    icon: Headphones,
    label: "Audio & Tech",
    query: "Best noise cancelling headphones for coding & flights",
    intent: "Commercial Research",
    cpc: "$2.80",
    color: "from-blue-500/20 to-indigo-500/10 text-blue-400 border-blue-500/30"
  },
  {
    icon: Plane,
    label: "Travel & Flights",
    query: "How to book cheap flights from NY to Tokyo in May",
    intent: "Transactional",
    cpc: "$3.40",
    color: "from-cyan-500/20 to-teal-500/10 text-cyan-400 border-cyan-500/30"
  },
  {
    icon: Briefcase,
    label: "Enterprise B2B",
    query: "Best sales CRM software for 50-person startup",
    intent: "High-Value Enterprise",
    cpc: "$14.50",
    color: "from-purple-500/20 to-pink-500/10 text-purple-400 border-purple-500/30"
  },
  {
    icon: Pill,
    label: "Health & Wellness",
    query: "Vitamin D deficiency symptoms & verified supplements",
    intent: "Commercial & Informational",
    cpc: "$2.10",
    color: "from-emerald-500/20 to-green-500/10 text-emerald-400 border-emerald-500/30"
  },
  {
    icon: Camera,
    label: "Creator Gear",
    query: "Top mirrorless cameras for 4K YouTube creators in 2026",
    intent: "Commercial Research",
    cpc: "$3.90",
    color: "from-amber-500/20 to-orange-500/10 text-amber-400 border-amber-500/30"
  }
];

export const SearchPresets: React.FC<SearchPresetsProps> = ({ onSelectQuery, currentQuery }) => {
  return (
    <div className="w-full max-w-4xl mx-auto mt-4">
      <div className="flex items-center justify-between mb-2 px-1">
        <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-blue-400" />
          High-Yield Search Categories (Click to Test Live):
        </span>
        <span className="text-[11px] text-slate-500 hidden sm:inline">
          Demonstrating zero-click monetized categories
        </span>
      </div>

      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        {PRESETS.map((preset, idx) => {
          const Icon = preset.icon;
          const isSelected = currentQuery === preset.query;
          return (
            <button
              key={idx}
              onClick={() => onSelectQuery(preset.query)}
              className={`flex-shrink-0 flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium border transition-all text-left ${
                isSelected
                  ? 'bg-blue-600/30 border-blue-500 text-white shadow-sm'
                  : `bg-slate-800/80 hover:bg-slate-700/80 border-slate-700/80 text-slate-300`
              }`}
            >
              <div className={`p-1 rounded-md bg-gradient-to-br ${preset.color}`}>
                <Icon className="w-3.5 h-3.5" />
              </div>
              <div className="flex flex-col">
                <span className="font-semibold text-slate-200">{preset.label}</span>
                <span className="text-[10px] text-slate-400 truncate max-w-[170px]">{preset.query}</span>
              </div>
              <span className="ml-1 text-[10px] px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-mono">
                {preset.cpc}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
