import React from 'react';
import { TrendingUp, Zap, DollarSign, ArrowUpRight, ShieldCheck, Activity } from 'lucide-react';
import { AggregateStats } from '../types';

interface ExecutiveKpiBarProps {
  stats: AggregateStats;
}

export const ExecutiveKpiBar: React.FC<ExecutiveKpiBarProps> = ({ stats }) => {
  return (
    <div className="bg-slate-900 border-b border-slate-800/80 px-4 py-3 text-slate-300">
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6">
        
        {/* KPI 1: Net Margin */}
        <div className="flex items-center gap-3 bg-slate-800/40 p-2.5 rounded-xl border border-slate-700/40">
          <div className="p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
            <TrendingUp className="w-4 h-4" />
          </div>
          <div>
            <div className="text-[11px] uppercase tracking-wider text-slate-400 font-medium">Search Profit Margin</div>
            <div className="text-base font-bold text-emerald-400 flex items-center gap-1">
              +{stats.averageMargin}%
              <ArrowUpRight className="w-3.5 h-3.5 text-emerald-500" />
            </div>
          </div>
        </div>

        {/* KPI 2: Compute Cost Saved */}
        <div className="flex items-center gap-3 bg-slate-800/40 p-2.5 rounded-xl border border-slate-700/40">
          <div className="p-2 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-400">
            <Zap className="w-4 h-4" />
          </div>
          <div>
            <div className="text-[11px] uppercase tracking-wider text-slate-400 font-medium">Inference Cost Saved</div>
            <div className="text-base font-bold text-blue-400">
              {stats.costSavedPercentage}% <span className="text-xs text-slate-400 font-normal">vs Heavy LLM</span>
            </div>
          </div>
        </div>

        {/* KPI 3: Attributed Contextual Revenue */}
        <div className="flex items-center gap-3 bg-slate-800/40 p-2.5 rounded-xl border border-slate-700/40">
          <div className="p-2 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-400">
            <DollarSign className="w-4 h-4" />
          </div>
          <div>
            <div className="text-[11px] uppercase tracking-wider text-slate-400 font-medium">Contextual Search GMV/Rev</div>
            <div className="text-base font-bold text-amber-300">
              ${stats.totalRevenueGenerated.toFixed(2)}
            </div>
          </div>
        </div>

        {/* KPI 4: Zero-Click Conversions */}
        <div className="flex items-center gap-3 bg-slate-800/40 p-2.5 rounded-xl border border-slate-700/40">
          <div className="p-2 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-cyan-400">
            <Activity className="w-4 h-4" />
          </div>
          <div>
            <div className="text-[11px] uppercase tracking-wider text-slate-400 font-medium">Micro-Ad Clicks Tracked</div>
            <div className="text-base font-bold text-cyan-300">
              {stats.totalClicksTracked} <span className="text-xs text-slate-400 font-normal">Actions</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
