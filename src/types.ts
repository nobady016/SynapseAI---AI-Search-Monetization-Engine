export interface SourceCitation {
  title: string;
  url: string;
  domain: string;
  snippet?: string;
  verified: boolean;
}

export interface CommerceCard {
  id: string;
  title: string;
  merchant: string;
  category: string;
  price: string;
  originalPrice?: string;
  rating: number;
  reviewsCount: number;
  imageUrl?: string;
  badge?: string; // e.g. "Editor's Choice", "Sponsored High-Match", "Exclusive 15% Off"
  couponCode?: string;
  features: string[];
  actionLabel: string;
  actionUrl?: string;
  estimatedCpc: number; // e.g. $1.85
  relevanceScore: number; // e.g. 98%
  sponsored: boolean;
}

export interface QueryEconomics {
  tokensUsed: {
    promptTokens: number;
    completionTokens: number;
    totalTokens: number;
  };
  computeCost: number; // e.g. $0.0018
  legacyZeroClickRevenue: number; // $0.0000 (Loss)
  contextualMonetizationValue: number; // e.g. $0.0480
  netMargin: number; // e.g. +96.2%
  savingsVsHeavyModel: number; // e.g. 74%
  latencyMs: number;
  modelRouted: string; // e.g. "gemini-3.7-flash (Search Grounded)"
  intentCategory: 'Transactional' | 'Commercial Research' | 'Informational' | 'Navigational' | 'High-Value Enterprise';
  intentConfidence: number; // e.g. 0.94
}

export interface SearchResponseData {
  query: string;
  summary: string;
  keyTakeaways: string[];
  citations: SourceCitation[];
  commerceCards: CommerceCard[];
  followUpQuestions: string[];
  economics: QueryEconomics;
  proTips?: string[];
  comparisonTable?: {
    headers: string[];
    rows: string[][];
  };
}

export interface AggregateStats {
  totalQueries: number;
  totalComputeCost: number;
  totalRevenueGenerated: number;
  totalClicksTracked: number;
  averageMargin: number;
  costSavedPercentage: number;
}
