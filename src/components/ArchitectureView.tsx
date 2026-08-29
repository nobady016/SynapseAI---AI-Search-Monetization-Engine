import React from 'react';
import { Layers, ArrowRight, Database, Cpu, Sparkles, DollarSign, ShieldCheck, Zap, Activity } from 'lucide-react';

export const ArchitectureView: React.FC = () => {
  const steps = [
    {
      step: "01",
      title: "Semantic Intent Classification",
      desc: "Analyzes user query in <15ms to categorize intent (Transactional, Commercial Research, Informational, or Enterprise B2B).",
      icon: Activity,
      color: "from-blue-500/20 to-indigo-500/10 text-blue-400 border-blue-500/30"
    },
    {
      step: "02",
      title: "Cost-Optimized Model Routing",
      desc: "Bypasses slow 10x expensive models. Routes directly to Gemini 3.7 Flash with real-time Search Grounding tools.",
      icon: Cpu,
      color: "from-cyan-500/20 to-teal-500/10 text-cyan-400 border-cyan-500/30"
    },
    {
      step: "03",
      title: "Contextual Micro-Commerce Insertion",
      desc: "Matches real-time advertiser inventory & exclusive deals dynamically aligned with synthesized answer content.",
      icon: DollarSign,
      color: "from-amber-500/20 to-orange-500/10 text-amber-400 border-amber-500/30"
    },
    {
      step: "04",
      title: "Zero-Hallucination Grounding",
      desc: "Cross-checks facts against live Google Search web indices and renders verified citation badges.",
      icon: ShieldCheck,
      color: "from-emerald-500/20 to-green-500/10 text-emerald-400 border-emerald-500/30"
    }
  ];

  return (
    <div className="space-y-6">
      
      {/* Overview Header */}
      <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-blue-400 font-bold text-xs uppercase tracking-wider">
              <Layers className="w-4 h-4" />
              <span>System Pipeline & Dataflow</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-white">
              End-to-End SynapseAI Engine Architecture
            </h2>
          </div>
          <a
            href="/api/download-diagram"
            download="SynapseAI_Architecture_Diagram.jpg"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition-all shadow-lg shadow-blue-500/20 flex-shrink-0"
          >
            <span>Download Diagram (JPG)</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
        <p className="text-xs sm:text-sm text-slate-400 max-w-3xl leading-relaxed">
          A high-throughput, low-latency search pipeline designed to replace traditional keyword auction ad-tech with intelligent generative contextual commerce units.
        </p>

        {/* High Resolution Visual Diagram */}
        <div className="rounded-2xl overflow-hidden border border-slate-800 bg-slate-950/80 p-2 shadow-2xl">
          <img
            src="/architecture_diagram.jpg"
            alt="SynapseAI System Architecture Diagram"
            className="w-full h-auto rounded-xl object-cover max-h-[460px] mx-auto hover:scale-[1.01] transition-transform duration-300"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>

      {/* 4 Pipeline Stages */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {steps.map((s, idx) => {
          const Icon = s.icon;
          return (
            <div
              key={idx}
              className="p-5 rounded-2xl bg-slate-800/40 border border-slate-700/60 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono font-bold text-slate-500 text-xs">{s.step}</span>
                  <div className={`p-2 rounded-xl bg-gradient-to-br ${s.color}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                </div>
                <h3 className="text-sm font-bold text-slate-100">{s.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{s.desc}</p>
              </div>
              <div className="pt-3 border-t border-slate-700/40 text-[10px] text-slate-500 font-mono flex items-center justify-between">
                <span>Latency Target: &lt;120ms</span>
                <span className="text-emerald-400">Optimal</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Comparison Blueprint */}
      <div className="p-6 rounded-3xl bg-slate-800/30 border border-slate-700/60 space-y-4">
        <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
          <Zap className="w-4 h-4 text-cyan-400" />
          Technical Stack & Platform Integration
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-1.5">
            <div className="font-bold text-blue-400">Generative Inference Layer</div>
            <p className="text-slate-400 leading-relaxed">
              Google GenAI SDK with <code>gemini-3.7-flash</code>, streaming capability, and built-in search grounding.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-1.5">
            <div className="font-bold text-cyan-400">Contextual Ad Matching</div>
            <p className="text-slate-400 leading-relaxed">
              Dynamic intent extraction coupled with real-time CPC yield calculators and coupon/deal lockers.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-1.5">
            <div className="font-bold text-emerald-400">Revenue Attribution Telemetry</div>
            <p className="text-slate-400 leading-relaxed">
              In-flight profit margin accounting tracking per-query compute cost against attributed micro-conversion revenue.
            </p>
          </div>
        </div>
      </div>

    </div>
  );
};
