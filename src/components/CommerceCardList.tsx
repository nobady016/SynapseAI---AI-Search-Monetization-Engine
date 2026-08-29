import React, { useState } from 'react';
import { ShoppingBag, Star, Tag, Check, ArrowRight, ShieldCheck, Zap, DollarSign, Sparkles } from 'lucide-react';
import { CommerceCard } from '../types';

interface CommerceCardListProps {
  cards: CommerceCard[];
  onActionClick: (card: CommerceCard) => void;
}

export const CommerceCardList: React.FC<CommerceCardListProps> = ({ cards, onActionClick }) => {
  const [copiedCoupon, setCopiedCoupon] = useState<string | null>(null);

  const handleCopyCoupon = (code: string, e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(code);
    setCopiedCoupon(code);
    setTimeout(() => setCopiedCoupon(null), 2500);
  };

  if (!cards || cards.length === 0) {
    return (
      <div className="p-6 rounded-2xl bg-slate-800/20 border border-slate-700/40 text-center text-slate-400 text-xs">
        No direct commerce units triggered for this informational query.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
            <ShoppingBag className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
              Contextual Match Units
              <span className="text-[10px] font-semibold uppercase px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                Live Monetization Active
              </span>
            </h3>
            <p className="text-[11px] text-slate-400">
              Zero-friction native deals matched specifically to this query intent
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3.5">
        {cards.map((card) => (
          <div
            key={card.id}
            className="group relative bg-slate-800/80 hover:bg-slate-800 border border-slate-700/80 hover:border-blue-500/50 rounded-2xl p-4 sm:p-5 transition-all shadow-md hover:shadow-xl hover:shadow-blue-500/5"
          >
            {/* Top metadata */}
            <div className="flex items-start justify-between gap-2 mb-2.5">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                    {card.merchant}
                  </span>
                  {card.badge && (
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-blue-500/10 text-blue-300 border border-blue-500/20">
                      {card.badge}
                    </span>
                  )}
                </div>
                <h4 className="text-sm font-bold text-slate-100 group-hover:text-blue-300 transition-colors">
                  {card.title}
                </h4>
              </div>

              {/* Price Tag */}
              <div className="text-right flex-shrink-0">
                <div className="text-base font-extrabold text-emerald-400">
                  {card.price}
                </div>
                {card.originalPrice && (
                  <div className="text-[11px] text-slate-500 line-through">
                    {card.originalPrice}
                  </div>
                )}
              </div>
            </div>

            {/* Rating & Reviews */}
            <div className="flex items-center gap-3 text-xs text-slate-400 mb-3">
              <div className="flex items-center gap-1 text-amber-400 font-semibold">
                <Star className="w-3.5 h-3.5 fill-amber-400" />
                <span>{card.rating}</span>
              </div>
              <span>•</span>
              <span>{card.reviewsCount.toLocaleString()} verified buyers</span>
              <span>•</span>
              <span className="text-cyan-400 font-medium">{card.relevanceScore}% match score</span>
            </div>

            {/* Key Features Pill */}
            {card.features && card.features.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mb-3.5">
                {card.features.map((feat, idx) => (
                  <span
                    key={idx}
                    className="text-[11px] px-2 py-1 rounded-md bg-slate-900/60 border border-slate-700/60 text-slate-300 flex items-center gap-1"
                  >
                    <Check className="w-3 h-3 text-emerald-400" />
                    {feat}
                  </span>
                ))}
              </div>
            )}

            {/* Action Bar & Coupon */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-slate-700/50">
              {card.couponCode ? (
                <button
                  onClick={(e) => handleCopyCoupon(card.couponCode!, e)}
                  className="px-2.5 py-1 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/20 text-xs font-mono font-semibold flex items-center gap-1.5 transition-all"
                  title="Click to copy coupon code"
                >
                  <Tag className="w-3 h-3" />
                  <span>{card.couponCode}</span>
                  {copiedCoupon === card.couponCode ? (
                    <span className="text-[10px] text-emerald-300 font-sans font-bold">Copied!</span>
                  ) : (
                    <span className="text-[10px] text-slate-400 font-sans">Copy</span>
                  )}
                </button>
              ) : (
                <div className="text-[10px] text-slate-500 flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
                  Verified Direct Partner
                </div>
              )}

              {/* Action Button */}
              <button
                onClick={() => onActionClick(card)}
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-xs font-bold shadow-md shadow-blue-500/20 flex items-center gap-1.5 transition-all cursor-pointer"
              >
                <span>{card.actionLabel}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Ad attribution micro-tag for Google compliance */}
            <div className="absolute top-2 right-2 text-[9px] text-slate-500 font-mono">
              CPC Yield: ${card.estimatedCpc.toFixed(2)}
            </div>

          </div>
        ))}
      </div>
    </div>
  );
};
