import React from 'react';
import { Sparkles, CheckCircle2, Lightbulb, ExternalLink, ShieldCheck, ArrowRight, BookOpen } from 'lucide-react';
import { SearchResponseData } from '../types';

interface AnswerSummaryProps {
  data: SearchResponseData;
  onFollowUpClick: (question: string) => void;
}

export const AnswerSummary: React.FC<AnswerSummaryProps> = ({ data, onFollowUpClick }) => {
  return (
    <div className="space-y-6">
      
      {/* Intent & Routing Badge Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-xl bg-slate-800/60 border border-slate-700/60 text-xs">
        <div className="flex items-center gap-2">
          <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-slate-400 font-medium">Intent Detected:</span>
          <span className="font-semibold text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded-md border border-blue-500/20">
            {data.economics.intentCategory} ({Math.round(data.economics.intentConfidence * 100)}% match)
          </span>
        </div>
        <div className="flex items-center gap-3 text-slate-400">
          <span>
            Model: <strong className="text-slate-200">{data.economics.modelRouted}</strong>
          </span>
          <span>•</span>
          <span>
            Latency: <strong className="text-slate-200">{data.economics.latencyMs}ms</strong>
          </span>
        </div>
      </div>

      {/* Main AI Synthesized Response */}
      <div className="bg-slate-800/40 rounded-2xl p-5 sm:p-6 border border-slate-700/60 shadow-lg">
        <div className="flex items-center gap-2 mb-3 text-blue-400 font-semibold text-sm">
          <Sparkles className="w-4 h-4 text-cyan-400" />
          <span>AI Synthesized Overview</span>
        </div>

        <p className="text-slate-200 text-sm sm:text-base leading-relaxed mb-6 font-normal">
          {data.summary}
        </p>

        {/* Key Takeaways */}
        {data.keyTakeaways && data.keyTakeaways.length > 0 && (
          <div className="mb-6">
            <h4 className="text-xs uppercase tracking-wider font-semibold text-slate-400 mb-3 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              Key Critical Findings
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {data.keyTakeaways.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-900/60 border border-slate-800 text-xs text-slate-300"
                >
                  <span className="flex-shrink-0 w-5 h-5 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20 flex items-center justify-center font-bold text-[10px]">
                    {idx + 1}
                  </span>
                  <span className="leading-snug">{item}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Pro Tips / Actionable Insights */}
        {data.proTips && data.proTips.length > 0 && (
          <div className="p-4 rounded-xl bg-amber-500/5 border border-amber-500/20 text-amber-200 text-xs">
            <div className="flex items-center gap-2 font-semibold text-amber-300 mb-2">
              <Lightbulb className="w-4 h-4 text-amber-400" />
              <span>Smart Search Insights & Pro-Tips</span>
            </div>
            <ul className="space-y-1.5 list-disc list-inside text-amber-200/90 leading-relaxed">
              {data.proTips.map((tip, idx) => (
                <li key={idx}>{tip}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Verified Citations & Grounding Sources */}
      {data.citations && data.citations.length > 0 && (
        <div className="bg-slate-800/30 rounded-2xl p-4 sm:p-5 border border-slate-700/40">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
              <BookOpen className="w-4 h-4 text-blue-400" />
              <span>Verified Search Citations ({data.citations.length})</span>
            </div>
            <span className="text-[11px] text-emerald-400 flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" />
              100% Grounded
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {data.citations.map((cite, idx) => (
              <a
                key={idx}
                href={cite.url}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-xl bg-slate-900/80 hover:bg-slate-900 border border-slate-800 hover:border-slate-700 text-xs transition-all group flex flex-col justify-between"
              >
                <div className="font-medium text-slate-300 group-hover:text-blue-300 line-clamp-2 mb-1.5">
                  {cite.title}
                </div>
                <div className="flex items-center justify-between text-[10px] text-slate-500">
                  <span className="font-mono text-slate-400">{cite.domain}</span>
                  <ExternalLink className="w-3 h-3 text-slate-500 group-hover:text-blue-400" />
                </div>
              </a>
            ))}
          </div>
        </div>
      )}

      {/* Interactive Follow-Up Questions */}
      {data.followUpQuestions && data.followUpQuestions.length > 0 && (
        <div className="p-4 rounded-2xl bg-slate-800/20 border border-slate-700/30">
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
            Explore Related Questions
          </div>
          <div className="flex flex-col sm:flex-row gap-2">
            {data.followUpQuestions.map((q, idx) => (
              <button
                key={idx}
                onClick={() => onFollowUpClick(q)}
                className="flex-1 p-2.5 rounded-xl bg-slate-800/60 hover:bg-slate-700/60 border border-slate-700/60 text-xs text-left text-slate-300 hover:text-white transition-all flex items-center justify-between gap-2"
              >
                <span className="line-clamp-1">{q}</span>
                <ArrowRight className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
              </button>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};
