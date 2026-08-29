import React, { useEffect } from 'react';
import { X, CheckCircle2, Sparkles, DollarSign, ShieldCheck, ArrowRight, ExternalLink } from 'lucide-react';
import { CommerceCard } from '../types';
import confetti from 'canvas-confetti';

interface CheckoutSimulationModalProps {
  card: CommerceCard | null;
  onClose: () => void;
}

export const CheckoutSimulationModal: React.FC<CheckoutSimulationModalProps> = ({ card, onClose }) => {
  useEffect(() => {
    if (card) {
      try {
        confetti({
          particleCount: 50,
          spread: 60,
          origin: { y: 0.6 }
        });
      } catch (e) {
        // ignore
      }
    }
  }, [card]);

  if (!card) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg bg-slate-900 border border-slate-700/80 rounded-3xl p-6 shadow-2xl text-slate-100 space-y-5">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-all"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Header Badge */}
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400">
              Zero-Click Micro-Conversion Triggered!
            </span>
            <h3 className="text-base font-bold text-slate-100">
              {card.merchant} Contextual Deal Gateway
            </h3>
          </div>
        </div>

        {/* Product Details Card */}
        <div className="p-4 rounded-2xl bg-slate-800/60 border border-slate-700/60 space-y-3">
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="text-xs text-slate-400">{card.category}</div>
              <div className="text-sm font-bold text-white">{card.title}</div>
            </div>
            <div className="text-right">
              <div className="text-lg font-extrabold text-emerald-400">{card.price}</div>
              {card.originalPrice && (
                <div className="text-xs text-slate-500 line-through">{card.originalPrice}</div>
              )}
            </div>
          </div>

          {/* Monetization Attribution Telemetry */}
          <div className="p-3 rounded-xl bg-blue-500/10 border border-blue-500/20 text-xs text-blue-300 space-y-1">
            <div className="flex items-center justify-between font-semibold text-blue-200">
              <span>Google Ad-Exchange Attribution:</span>
              <span className="font-mono text-emerald-400">+${(card.estimatedCpc * 0.12).toFixed(4)} CPC Credit</span>
            </div>
            <div className="text-[11px] text-blue-300/80">
              Attributed to contextual search intent: <strong className="text-white">{card.relevanceScore}% precision match</strong>.
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-2">
          <a
            href={card.actionUrl || "https://www.google.com"}
            target="_blank"
            rel="noreferrer"
            className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-blue-500/25 transition-all cursor-pointer"
          >
            <span>Proceed to Official Merchant Partner</span>
            <ExternalLink className="w-4 h-4" />
          </a>
          
          <button
            onClick={onClose}
            className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition-all"
          >
            Back to Search Results
          </button>
        </div>

      </div>
    </div>
  );
};
