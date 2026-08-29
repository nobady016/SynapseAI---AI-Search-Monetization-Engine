import React from 'react';
import { X, Sparkles, Target, DollarSign, Cpu, ShieldCheck, Trophy, CheckCircle2, ArrowRight } from 'lucide-react';

interface GoogleExecutivePitchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const GoogleExecutivePitchModal: React.FC<GoogleExecutivePitchModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-slate-900 border border-slate-700 rounded-3xl p-6 sm:p-8 shadow-2xl text-slate-100 space-y-6">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-all"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Title Header */}
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold">
            <Trophy className="w-3.5 h-3.5" />
            <span>Why Google Engineers & Leadership Need This System</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
            Solving the $175B Zero-Click Search & GPU Compute Dilemma
          </h2>
          <p className="text-xs sm:text-sm text-slate-400">
            How this architecture safeguards Google's core search ad revenue while reducing generative inference costs by over 70%.
          </p>
        </div>

        {/* 3 Core Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          
          {/* Pillar 1 */}
          <div className="p-4 rounded-2xl bg-slate-800/50 border border-slate-700/60 space-y-2">
            <div className="p-2 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 w-fit">
              <DollarSign className="w-4 h-4" />
            </div>
            <h3 className="text-sm font-bold text-slate-100">1. Contextual Micro-Ads</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Replaces dead blue links with high-utility interactive product cards, price lockers, and coupon triggers embedded directly into AI synthesis.
            </p>
          </div>

          {/* Pillar 2 */}
          <div className="p-4 rounded-2xl bg-slate-800/50 border border-slate-700/60 space-y-2">
            <div className="p-2 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400 w-fit">
              <Cpu className="w-4 h-4" />
            </div>
            <h3 className="text-sm font-bold text-slate-100">2. Smart Model Routing</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Dynamically routes queries to low-latency, hyper-efficient models (Gemini Flash) with search grounding, keeping per-query compute cost under $0.002.
            </p>
          </div>

          {/* Pillar 3 */}
          <div className="p-4 rounded-2xl bg-slate-800/50 border border-slate-700/60 space-y-2">
            <div className="p-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 w-fit">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <h3 className="text-sm font-bold text-slate-100">3. Zero Hallucination Trust</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Grounds all facts with authoritative live citations and verification badges, establishing superior user trust over competitors.
            </p>
          </div>

        </div>

        {/* The Concrete Numbers Comparison */}
        <div className="p-5 rounded-2xl bg-slate-800/30 border border-slate-700/60 space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300">
            Unit Economics Comparison (Per 1,000,000 Searches)
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
              <div className="text-slate-400 mb-1">Traditional Search (10 Links)</div>
              <div className="text-sm font-bold text-slate-200">Revenue: $35k</div>
              <div className="text-slate-500">Compute: $0.2k</div>
              <div className="text-emerald-400 font-semibold mt-1">Profit: +$34.8k</div>
            </div>

            <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30">
              <div className="text-rose-300 font-semibold mb-1">Unmonetized AI Overview</div>
              <div className="text-sm font-bold text-rose-200">Revenue: $0.0k</div>
              <div className="text-rose-400">Compute: $24.0k</div>
              <div className="text-rose-400 font-bold mt-1">Loss: -$24.0k ❌</div>
            </div>

            <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30">
              <div className="text-emerald-300 font-semibold mb-1">SynapseAI Grounded Engine</div>
              <div className="text-sm font-bold text-emerald-200">Revenue: $48k</div>
              <div className="text-slate-300">Compute: $2.1k</div>
              <div className="text-emerald-400 font-bold mt-1">Net Profit: +$45.9k ✨</div>
            </div>
          </div>
        </div>

        {/* Pitch Summary */}
        <div className="p-4 rounded-2xl bg-gradient-to-r from-blue-600/20 to-indigo-600/20 border border-blue-500/30 text-xs text-slate-200 leading-relaxed">
          <div className="font-bold text-blue-300 mb-1 flex items-center gap-1.5">
            <Sparkles className="w-4 h-4" />
            Why this guarantees leadership attention:
          </div>
          Demonstrating this project shows that you are not just a frontend or API developer, but a full-stack product architect who understands <strong>Core Search Business Economics, GPU Inference Constraints, and Next-Gen Monetization Design</strong>.
        </div>

        {/* Action button */}
        <button
          onClick={onClose}
          className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs transition-all shadow-lg shadow-blue-500/20"
        >
          Got It, Return to Live Demo
        </button>

      </div>
    </div>
  );
};
