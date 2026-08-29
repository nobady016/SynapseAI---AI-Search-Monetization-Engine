import React from 'react';
import { Cpu, DollarSign, TrendingUp, AlertTriangle, ArrowRight, Zap, CheckCircle, BarChart3 } from 'lucide-react';
import { QueryEconomics } from '../types';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend, CartesianGrid } from 'recharts';

interface EconomicsInspectorProps {
  economics: QueryEconomics;
}

export const EconomicsInspector: React.FC<EconomicsInspectorProps> = ({ economics }) => {
  // Chart data comparing 1M Search queries
  const chartData = [
    {
      scenario: "Legacy Search",
      computeCost: 0.20, // $200 per 1M queries
      adRevenue: 35.0,  // $35,000 ad revenue (traditional blue links)
      netProfit: 34.8
    },
    {
      scenario: "Unmonetized AI Overview",
      computeCost: 24.0, // $24,000 per 1M queries (Loss!)
      adRevenue: 0.0,   // Zero click -> zero ads
      netProfit: -24.0
    },
    {
      scenario: "SynapseAI Engine",
      computeCost: 2.1,  // $2,100 per 1M queries (optimized flash routing)
      adRevenue: 48.0,  // $48,000 contextual micro-commerce yield
      netProfit: 45.9
    }
  ];

  return (
    <div className="space-y-6">
      
      {/* Top Banner Alert on the Core Crisis */}
      <div className="p-4 rounded-2xl bg-gradient-to-r from-slate-900 via-slate-850 to-slate-900 border border-slate-700/80 shadow-xl">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400">
              <Cpu className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-100">
                Live Query Economics & Token Breakdown
              </h3>
              <p className="text-xs text-slate-400">
                Real-time telemetry for this exact search synthesis
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold">
              Net Margin: {economics.netMargin}%
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold">
              {economics.savingsVsHeavyModel}% Compute Saved
            </span>
          </div>
        </div>
      </div>

      {/* 3-Column Telemetry Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        
        {/* Metric 1: Compute Cost */}
        <div className="p-4 rounded-2xl bg-slate-800/60 border border-slate-700/60 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
              <span>Compute Inference Cost</span>
              <Zap className="w-3.5 h-3.5 text-blue-400" />
            </div>
            <div className="text-xl font-extrabold text-blue-400 font-mono">
              ${economics.computeCost.toFixed(5)}
            </div>
          </div>
          <div className="mt-3 pt-2.5 border-t border-slate-700/40 text-[11px] text-slate-400 flex items-center justify-between">
            <span>Tokens: {economics.tokensUsed.totalTokens}</span>
            <span className="text-slate-500 font-mono">({economics.tokensUsed.promptTokens} in / {economics.tokensUsed.completionTokens} out)</span>
          </div>
        </div>

        {/* Metric 2: Legacy AI Overview Loss */}
        <div className="p-4 rounded-2xl bg-rose-500/5 border border-rose-500/20 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-xs text-rose-400 mb-1">
              <span>Standard Zero-Click Ad Yield</span>
              <AlertTriangle className="w-3.5 h-3.5 text-rose-400" />
            </div>
            <div className="text-xl font-extrabold text-rose-400 font-mono">
              $0.0000 <span className="text-xs font-normal text-rose-300/80">(100% Loss)</span>
            </div>
          </div>
          <div className="mt-3 pt-2.5 border-t border-rose-500/20 text-[11px] text-rose-300/80">
            Traditional blue-link ads get 0 clicks in AI answers.
          </div>
        </div>

        {/* Metric 3: SynapseAI Contextual Revenue */}
        <div className="p-4 rounded-2xl bg-emerald-500/5 border border-emerald-500/20 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-xs text-emerald-400 mb-1">
              <span>Synapse Contextual Ad Yield</span>
              <DollarSign className="w-3.5 h-3.5 text-emerald-400" />
            </div>
            <div className="text-xl font-extrabold text-emerald-400 font-mono">
              ${economics.contextualMonetizationValue.toFixed(4)}
            </div>
          </div>
          <div className="mt-3 pt-2.5 border-t border-emerald-500/20 text-[11px] text-emerald-300 flex items-center justify-between">
            <span>Net Profit per query:</span>
            <span className="font-bold font-mono">
              +${(economics.contextualMonetizationValue - economics.computeCost).toFixed(4)}
            </span>
          </div>
        </div>

      </div>

      {/* The 1M Query Comparison Chart */}
      <div className="p-5 rounded-2xl bg-slate-800/40 border border-slate-700/60">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h4 className="text-sm font-bold text-slate-100 flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-cyan-400" />
              Scale Projection: Economics Per 1 Million Queries (in $k USD)
            </h4>
            <p className="text-xs text-slate-400">
              Comparing Traditional Search vs Standard Unmonetized AI Overviews vs SynapseAI Engine
            </p>
          </div>
        </div>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.5} />
              <XAxis dataKey="scenario" stroke="#94a3b8" fontSize={11} tickLine={false} />
              <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} />
              <Tooltip
                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', fontSize: '12px', color: '#fff' }}
                formatter={(value: any) => [`$${value}k USD`, '']}
              />
              <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
              <Bar dataKey="computeCost" name="Compute Cost ($k)" fill="#ef4444" radius={[4, 4, 0, 0]} />
              <Bar dataKey="adRevenue" name="Search Revenue ($k)" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              <Bar dataKey="netProfit" name="Net Search Profit ($k)" fill="#10b981" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Google Strategic Takeaway Table */}
      <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 text-xs">
        <h4 className="font-bold text-slate-200 uppercase tracking-wider mb-3 text-[11px] text-blue-400">
          Executive Takeaway for Search Leadership
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-3 rounded-xl bg-slate-800/40 border border-slate-700/40 space-y-1.5">
            <div className="font-semibold text-slate-200 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-rose-500" />
              The Threat (Status Quo)
            </div>
            <p className="text-slate-400 leading-relaxed">
              If Google serves generic text AI Overviews without native micro-units, searchers never click out. Ad revenue declines by up to 35% while GPU data-center electricity costs surge 8x.
            </p>
          </div>

          <div className="p-3 rounded-xl bg-slate-800/40 border border-slate-700/40 space-y-1.5">
            <div className="font-semibold text-emerald-400 flex items-center gap-1.5">
              <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
              The SynapseAI Solution
            </div>
            <p className="text-slate-400 leading-relaxed">
              Seamlessly blends high-utility interactive product cards, price comparison locks, and coupon codes into AI answers. Users get faster resolution, while Google monetizes zero-click answers at a 96% gross margin.
            </p>
          </div>
        </div>
      </div>

    </div>
  );
};
