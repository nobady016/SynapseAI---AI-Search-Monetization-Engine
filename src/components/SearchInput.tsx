import React, { useState } from 'react';
import { Search, Sparkles, ArrowRight, Loader2, Compass } from 'lucide-react';

interface SearchInputProps {
  onSearch: (query: string) => void;
  isLoading: boolean;
  initialQuery?: string;
}

export const SearchInput: React.FC<SearchInputProps> = ({ onSearch, isLoading, initialQuery = '' }) => {
  const [query, setQuery] = useState(initialQuery);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim() && !isLoading) {
      onSearch(query.trim());
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto">
      <form onSubmit={handleSubmit} className="relative group">
        <div className="relative flex items-center bg-slate-800/90 hover:bg-slate-800 border border-slate-700/80 focus-within:border-blue-500 rounded-2xl shadow-xl shadow-slate-950/40 transition-all p-2">
          
          {/* Search Icon */}
          <div className="pl-3 pr-2 text-slate-400">
            <Search className="w-5 h-5 group-focus-within:text-blue-400 transition-colors" />
          </div>

          {/* Text Input */}
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search anything (e.g. 'Best noise cancelling headphones for flights', 'Tokyo flights in May')..."
            className="w-full bg-transparent border-none outline-none text-slate-100 placeholder-slate-400 text-sm sm:text-base py-2 px-1 focus:ring-0"
            disabled={isLoading}
          />

          {/* Action Button */}
          <button
            type="submit"
            disabled={!query.trim() || isLoading}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-2 transition-all ${
              query.trim() && !isLoading
                ? 'bg-blue-600 hover:bg-blue-500 text-white shadow-md shadow-blue-500/25 cursor-pointer'
                : 'bg-slate-700 text-slate-400 cursor-not-allowed'
            }`}
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin text-white" />
                <span className="hidden sm:inline">Synthesizing...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 text-cyan-300" />
                <span>Search</span>
                <ArrowRight className="w-3.5 h-3.5 hidden sm:inline" />
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};
