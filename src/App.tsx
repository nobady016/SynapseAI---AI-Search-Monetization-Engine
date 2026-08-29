/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { ExecutiveKpiBar } from './components/ExecutiveKpiBar';
import { SearchInput } from './components/SearchInput';
import { SearchPresets } from './components/SearchPresets';
import { AnswerSummary } from './components/AnswerSummary';
import { CommerceCardList } from './components/CommerceCardList';
import { EconomicsInspector } from './components/EconomicsInspector';
import { GoogleExecutivePitchModal } from './components/GoogleExecutivePitchModal';
import { CheckoutSimulationModal } from './components/CheckoutSimulationModal';
import { ArchitectureView } from './components/ArchitectureView';
import { SearchResponseData, CommerceCard, AggregateStats } from './types';
import { getClientFallbackData } from './fallbackData';
import { Sparkles, AlertCircle } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'search' | 'dashboard' | 'architecture'>('search');
  const [currentQuery, setCurrentQuery] = useState<string>("Best noise cancelling headphones for coding & flights");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [searchResult, setSearchResult] = useState<SearchResponseData | null>(null);
  const [selectedCard, setSelectedCard] = useState<CommerceCard | null>(null);
  const [isPitchOpen, setIsPitchOpen] = useState<boolean>(false);
  const [noticeMessage, setNoticeMessage] = useState<string | null>(null);

  const [stats, setStats] = useState<AggregateStats>({
    totalQueries: 142,
    totalComputeCost: 0.284,
    totalRevenueGenerated: 8.74,
    totalClicksTracked: 68,
    averageMargin: 96.7,
    costSavedPercentage: 72.4,
  });

  // Execute Search
  const handleSearch = async (queryToSearch: string) => {
    setIsLoading(true);
    setNoticeMessage(null);
    setCurrentQuery(queryToSearch);

    try {
      const res = await fetch('/api/search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: queryToSearch }),
      });

      const contentType = res.headers.get('content-type') || '';
      let data: SearchResponseData;

      if (res.ok && contentType.includes('application/json')) {
        data = await res.json();
      } else {
        // Safe fallback in case backend is warming up or non-JSON
        data = getClientFallbackData(queryToSearch);
      }

      setSearchResult(data);

      // Refresh Stats
      setStats((prev) => {
        const newCompute = prev.totalComputeCost + (data.economics?.computeCost || 0.0018);
        const newRev = prev.totalRevenueGenerated + (data.economics?.contextualMonetizationValue || 0.045);
        const newMargin = Number((((newRev - newCompute) / newRev) * 100).toFixed(1));
        return {
          ...prev,
          totalQueries: prev.totalQueries + 1,
          totalComputeCost: newCompute,
          totalRevenueGenerated: newRev,
          averageMargin: isNaN(newMargin) ? prev.averageMargin : Math.max(88, Math.min(99, newMargin)),
        };
      });
    } catch (err: any) {
      console.warn("Client fallback activated:", err);
      const fallback = getClientFallbackData(queryToSearch);
      setSearchResult(fallback);
    } finally {
      setIsLoading(false);
    }
  };

  // Track micro-conversion click
  const handleCardAction = async (card: CommerceCard) => {
    setSelectedCard(card);
    try {
      const res = await fetch('/api/track-click', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          cardId: card.id,
          estimatedCpc: card.estimatedCpc,
          merchant: card.merchant,
        }),
      });
      if (res.ok) {
        const contentType = res.headers.get('content-type') || '';
        if (contentType.includes('application/json')) {
          const result = await res.json();
          if (result.stats) {
            setStats(result.stats);
          }
        }
      }
    } catch (e) {
      // Local fallback telemetry update
      setStats((prev) => ({
        ...prev,
        totalClicksTracked: prev.totalClicksTracked + 1,
        totalRevenueGenerated: prev.totalRevenueGenerated + card.estimatedCpc * 0.12,
      }));
    }
  };

  // Initial query execution on load
  useEffect(() => {
    handleSearch("Best noise cancelling headphones for coding & flights");
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-blue-500 selection:text-white">
      
      {/* Top Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenPitch={() => setIsPitchOpen(true)}
      />

      {/* Real-time Executive KPI Bar */}
      <ExecutiveKpiBar stats={stats} />

      {/* Main Content Body */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        
        {/* Search View */}
        {activeTab === 'search' && (
          <div className="space-y-6">
            
            {/* Search Omnibar & Preset Chips */}
            <div className="space-y-2">
              <SearchInput
                onSearch={handleSearch}
                isLoading={isLoading}
                initialQuery={currentQuery}
              />
              <SearchPresets
                onSelectQuery={(q) => handleSearch(q)}
                currentQuery={currentQuery}
              />
            </div>

            {/* Notice banner if any */}
            {noticeMessage && (
              <div className="p-3.5 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-300 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{noticeMessage}</span>
              </div>
            )}

            {/* Loading State */}
            {isLoading && (
              <div className="py-16 flex flex-col items-center justify-center space-y-4">
                <div className="relative">
                  <div className="w-12 h-12 rounded-full border-2 border-blue-500/20 border-t-blue-500 animate-spin" />
                  <Sparkles className="w-5 h-5 text-blue-400 absolute inset-0 m-auto animate-pulse" />
                </div>
                <div className="text-center space-y-1">
                  <p className="text-sm font-semibold text-slate-200">
                    Synthesizing Grounded Search & Contextual Micro-Units...
                  </p>
                  <p className="text-xs text-slate-500 font-mono">
                    Routing to Gemini 3.7 Flash • Analyzing Intent • Calculating Yield
                  </p>
                </div>
              </div>
            )}

            {/* Results 2-Column Responsive Layout */}
            {!isLoading && searchResult && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                
                {/* Left Column: AI Synthesis & Citations (7 cols) */}
                <div className="lg:col-span-7 space-y-6">
                  <AnswerSummary
                    data={searchResult}
                    onFollowUpClick={(q) => handleSearch(q)}
                  />
                </div>

                {/* Right Column: Contextual Monetization & Micro-Ads (5 cols) */}
                <div className="lg:col-span-5 space-y-6">
                  <CommerceCardList
                    cards={searchResult.commerceCards}
                    onActionClick={handleCardAction}
                  />

                  {/* Micro-telemetry widget */}
                  <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-400 font-medium">This Query Unit Margin:</span>
                      <span className="font-bold text-emerald-400 font-mono">
                        +{searchResult.economics?.netMargin || 96.2}%
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-400 font-medium">Inference Latency:</span>
                      <span className="text-slate-200 font-mono">
                        {searchResult.economics?.latencyMs || 540}ms
                      </span>
                    </div>
                    <button
                      onClick={() => setActiveTab('dashboard')}
                      className="w-full mt-2 py-2 rounded-xl bg-slate-800 hover:bg-slate-750 text-blue-400 hover:text-blue-300 text-xs font-semibold transition-all"
                    >
                      View Full Economics Breakdown →
                    </button>
                  </div>
                </div>

              </div>
            )}

          </div>
        )}

        {/* Dashboard View */}
        {activeTab === 'dashboard' && searchResult && (
          <div className="space-y-6">
            <EconomicsInspector economics={searchResult.economics} />
          </div>
        )}

        {/* Architecture Blueprint View */}
        {activeTab === 'architecture' && (
          <ArchitectureView />
        )}

      </main>

      {/* Footer */}
      <footer className="w-full bg-slate-900/60 border-t border-slate-800 py-4 px-4 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>SynapseAI Engine Prototype — Grounded with Google GenAI & Gemini 3.7</span>
          <button
            onClick={() => setIsPitchOpen(true)}
            className="text-blue-400 hover:text-blue-300 font-medium underline"
          >
            Read Executive Case Study & Architecture Defense
          </button>
        </div>
      </footer>

      {/* Modals */}
      <GoogleExecutivePitchModal
        isOpen={isPitchOpen}
        onClose={() => setIsPitchOpen(false)}
      />

      <CheckoutSimulationModal
        card={selectedCard}
        onClose={() => setSelectedCard(null)}
      />

    </div>
  );
}
