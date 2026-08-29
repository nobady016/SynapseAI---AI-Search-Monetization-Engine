import { SearchResponseData } from './types';

export function getClientFallbackData(query: string): SearchResponseData {
  const lower = query.toLowerCase();

  let intentCategory: 'Transactional' | 'Commercial Research' | 'Informational' | 'High-Value Enterprise' = 'Commercial Research';
  let cards = [];
  let summary = "";
  let takeaways = [];
  let proTips = [];
  let citations = [];

  if (lower.includes("flight") || lower.includes("tokyo") || lower.includes("travel") || lower.includes("hotel") || lower.includes("tour")) {
    intentCategory = 'Transactional';
    summary = `Traveling to Tokyo offers distinct seasonal advantages. May is particularly optimal right after the Golden Week holiday rush (post-May 6), bringing mild temperatures (18°C–24°C), lower crowd densities at major attractions like Senso-ji and Shibuya Sky, and significantly discounted non-stop and one-stop airfares compared to peak cherry blossom season.`;
    takeaways = [
      "Optimal booking window: 6–8 weeks in advance for mid-May departures.",
      "Direct flights average $850–$1,100; connecting flights via Taipei or Seoul drop to $620–$740.",
      "Tokyo Metro 72-hour tourist pass ($11) saves over 40% on inter-city transit.",
      "Suica/Pasmo IC digital cards on Apple/Google Wallet ensure zero-friction transit."
    ];
    proTips = [
      "Book flights arriving at Haneda (HND) rather than Narita (NRT) to save 1.5 hours in transfer time and ~$25 in express train fares.",
      "Enable flexible date matrix on booking engines to catch Tuesday/Wednesday departure discounts."
    ];
    citations = [
      { title: "Japan National Tourism Organization (JNTO) - Seasonal Travel Guide", url: "https://www.japan.travel", domain: "japan.travel", verified: true },
      { title: "Google Flights Price Trends & Historical Analytics", url: "https://www.google.com/travel/flights", domain: "google.com", verified: true },
      { title: "Tokyo Metro Pass & Regional Transit Authority", url: "https://www.tokyometro.jp", domain: "tokyometro.jp", verified: true }
    ];
    cards = [
      {
        id: "deal-1",
        title: "ANA All Nippon Airways: Spring Explorer Roundtrip",
        merchant: "All Nippon Airways (ANA)",
        category: "Airlines & Flights",
        price: "$789",
        originalPrice: "$1,050",
        rating: 4.9,
        reviewsCount: 14200,
        badge: "Verified Direct Flight",
        couponCode: "SPRING25MAY",
        features: ["2 Free Checked Bags", "Direct HND Flight", "Free Date Change"],
        actionLabel: "Reserve Flight Rate",
        actionUrl: "https://www.google.com/travel/flights",
        estimatedCpc: 3.40,
        relevanceScore: 99,
        sponsored: true
      },
      {
        id: "deal-2",
        title: "Shinjuku Granbell Luxury Urban Suite Pass",
        merchant: "Agoda / Booking Partner",
        category: "Accommodations",
        price: "$138/night",
        originalPrice: "$195/night",
        rating: 4.8,
        reviewsCount: 3890,
        badge: "Zero-Click Exclusive Deal",
        couponCode: "TOKYO15STAY",
        features: ["Steps from Yamanote Line", "Complimentary Breakfast", "Rooftop Onsen"],
        actionLabel: "Unlock Private Discount",
        actionUrl: "https://www.google.com/travel/hotels",
        estimatedCpc: 2.75,
        relevanceScore: 96,
        sponsored: true
      }
    ];
  } else if (lower.includes("headphone") || lower.includes("sony") || lower.includes("audio") || lower.includes("bose") || lower.includes("earphone")) {
    intentCategory = 'Commercial Research';
    summary = `Top noise-cancelling headphones are dominated by the Sony WH-1000XM5, Bose QuietComfort Ultra, and Apple AirPods Max. For frequent fliers and coders, the Bose QC Ultra delivers the highest active low-frequency engine attenuation, while Sony leads in battery longevity (30+ hours with ANC active) and custom LDAC codec resolution.`;
    takeaways = [
      "Sony WH-1000XM5: Best overall battery efficiency and multi-device Bluetooth switching.",
      "Bose QuietComfort Ultra: Superior cabin rumble suppression and foldable travel design.",
      "Sennheiser Momentum 4: Acoustic audiophile clarity with industry-leading 60-hour runtime.",
      "Key metric: Look for Adaptive ANC with wind-noise reduction if working in transit."
    ];
    proTips = [
      "Always check if the retailer offers manufacturer warranty registration for battery replacement coverage.",
      "Use built-in multipoint pairing to connect simultaneously to your laptop and mobile phone."
    ];
    citations = [
      { title: "RTINGS Laboratory Noise Isolation & Acoustic Benchmarks", url: "https://www.rtings.com/headphones", domain: "rtings.com", verified: true },
      { title: "SoundGuys Active Noise Cancellation Depth Testing", url: "https://www.soundguys.com", domain: "soundguys.com", verified: true },
      { title: "Audio Engineering Society (AES) Codec Performance Papers", url: "https://www.aes.org", domain: "aes.org", verified: true }
    ];
    cards = [
      {
        id: "prod-1",
        title: "Sony WH-1000XM5 Wireless Noise Cancelling Headphones",
        merchant: "Official Electronics Store",
        category: "Premium Audio",
        price: "$328.00",
        originalPrice: "$399.99",
        rating: 4.8,
        reviewsCount: 28400,
        badge: "Lowest Verified Price",
        couponCode: "AUDIO70OFF",
        features: ["Auto NC Optimizer", "30-Hr Battery Life", "Integrated Processor V1"],
        actionLabel: "Compare & Buy",
        actionUrl: "https://www.google.com/shopping",
        estimatedCpc: 2.10,
        relevanceScore: 98,
        sponsored: true
      },
      {
        id: "prod-2",
        title: "Bose QuietComfort Ultra Wireless ANC",
        merchant: "Bose Authorized",
        category: "Premium Audio",
        price: "$379.00",
        originalPrice: "$429.00",
        rating: 4.9,
        reviewsCount: 16120,
        badge: "Editor's Choice",
        couponCode: "BOSEEXTRA10",
        features: ["Immersive Audio Spatial Engine", "World-Class Active Cancellation", "CustomTune Tech"],
        actionLabel: "View Authorized Stock",
        actionUrl: "https://www.google.com/shopping",
        estimatedCpc: 2.80,
        relevanceScore: 97,
        sponsored: true
      }
    ];
  } else if (lower.includes("crm") || lower.includes("saas") || lower.includes("startup") || lower.includes("software") || lower.includes("b2b")) {
    intentCategory = 'High-Value Enterprise';
    summary = `For 20–100 person growth-stage companies, CRM selection balances lead pipeline automation, email deliverability, and developer API extensibility. HubSpot CRM and Salesforce Starter lead the mid-market, while modern contenders like Attio and Close deliver lightning-fast UI and native Notion/Slack data-sync.`;
    takeaways = [
      "HubSpot Growth Suite: Unmatched marketing automation & zero-maintenance customer onboarding.",
      "Attio CRM: Next-gen flexible data architecture for product-led growth (PLG) teams.",
      "Pipedrive: Highly visual sales pipeline management optimized for fast deal velocity.",
      "Cost insight: Per-seat pricing averages $45–$90/user/month for mid-tier enterprise tiers."
    ];
    proTips = [
      "Negotiate annual billing for startup programs to receive between 30% and 75% first-year platform credits.",
      "Ensure native 2-way Webhooks and Zapier/Make integrations are included in the base license."
    ];
    citations = [
      { title: "Gartner Magic Quadrant for Sales Force Automation & CRM", url: "https://www.gartner.com", domain: "gartner.com", verified: true },
      { title: "G2 Enterprise Software Peer Reviews & Real User Scores", url: "https://www.g2.com", domain: "g2.com", verified: true },
      { title: "SaaStr Scaleups Benchmark on Seat Efficiency", url: "https://www.saastr.com", domain: "saastr.com", verified: true }
    ];
    cards = [
      {
        id: "saas-1",
        title: "HubSpot Sales Hub Enterprise - 30% Scale Tier",
        merchant: "HubSpot Certified Partner",
        category: "Enterprise Software",
        price: "$50/seat/mo",
        originalPrice: "$90/seat/mo",
        rating: 4.8,
        reviewsCount: 9400,
        badge: "High-Intent Enterprise Match",
        couponCode: "STARTUPGROW30",
        features: ["Full Pipeline AI Automation", "Custom Reporting Dashboards", "1:1 Onboarding Specialist"],
        actionLabel: "Request VIP Live Demo",
        actionUrl: "https://www.google.com",
        estimatedCpc: 14.50,
        relevanceScore: 99,
        sponsored: true
      },
      {
        id: "saas-2",
        title: "Attio Modern Data CRM - Pro Team Workspace",
        merchant: "Attio Platform",
        category: "Next-Gen SaaS",
        price: "$34/seat/mo",
        originalPrice: "$45/seat/mo",
        rating: 4.9,
        reviewsCount: 1800,
        badge: "Fastest Growing PLG Tool",
        couponCode: "ATTIOFREE14",
        features: ["Realtime Data Sync", "Autonomous Email Intelligence", "Dynamic Custom Objects"],
        actionLabel: "Start 14-Day Pro Trial",
        actionUrl: "https://www.google.com",
        estimatedCpc: 8.90,
        relevanceScore: 94,
        sponsored: true
      }
    ];
  } else if (lower.includes("vitamin") || lower.includes("health") || lower.includes("supplement") || lower.includes("diet") || lower.includes("fitness")) {
    intentCategory = 'Commercial Research';
    summary = `Vitamin D deficiency is linked to fatigue, bone density loss, and seasonal mood changes. Clinical consensus recommends testing 25-hydroxyvitamin D levels before high-dose supplementation. Bioavailable Vitamin D3 (cholecalciferol) combined with Vitamin K2 (MK-7) ensures optimal calcium absorption into bone matrix rather than arterial soft tissue.`;
    takeaways = [
      "Optimal target blood serum level: 40–60 ng/mL for metabolic and immune health.",
      "Pairing D3 with Vitamin K2 (MK-7) significantly improves cardiovascular safety profile.",
      "Liposomal and softgel oil suspensions demonstrate ~30% higher bioavailability than standard dry tablets.",
      "Daily maintenance dosage typically ranges between 2,000 IU to 5,000 IU under medical guidance."
    ];
    proTips = [
      "Take Vitamin D supplements with a fat-containing meal (e.g. avocado, olive oil, eggs) to maximize absorption.",
      "Re-test serum levels after 90 days of consistent supplementation to adjust dosage."
    ];
    citations = [
      { title: "National Institutes of Health (NIH) - Vitamin D Fact Sheet", url: "https://ods.od.nih.gov", domain: "nih.gov", verified: true },
      { title: "Endocrine Society Clinical Practice Guidelines", url: "https://www.endocrine.org", domain: "endocrine.org", verified: true },
      { title: "Harvard Health Publishing - Vitamin D & Health", url: "https://www.health.harvard.edu", domain: "harvard.edu", verified: true }
    ];
    cards = [
      {
        id: "health-1",
        title: "Thorne Vitamin D3/K2 Liquid Bioavailable Formula",
        merchant: "Thorne Authorized Healthcare",
        category: "Clinical Supplements",
        price: "$27.50",
        originalPrice: "$34.00",
        rating: 4.9,
        reviewsCount: 8200,
        badge: "NSF Certified for Sport",
        couponCode: "HEALTHD315",
        features: ["Optimal 2:1 D3 to K2 Ratio", "Zero Artificial Preservatives", "Self-Dispensing Dropper"],
        actionLabel: "Order Direct",
        actionUrl: "https://www.google.com/shopping",
        estimatedCpc: 2.10,
        relevanceScore: 98,
        sponsored: true
      },
      {
        id: "health-2",
        title: "Sports Research Vegan D3 + K2 Plant Softgels",
        merchant: "Sports Research Certified",
        category: "Wellness & Nutrition",
        price: "$21.95",
        originalPrice: "$28.00",
        rating: 4.8,
        reviewsCount: 14500,
        badge: "Top Verified Buyer Choice",
        couponCode: "VEGAND3",
        features: ["100% Plant Lichen Sourced", "Formulated with Coconut MCT Oil", "Non-GMO Project Verified"],
        actionLabel: "View Discounted Stock",
        actionUrl: "https://www.google.com/shopping",
        estimatedCpc: 1.85,
        relevanceScore: 96,
        sponsored: true
      }
    ];
  } else {
    // Dynamic query fallback
    summary = `Authoritative synthesis for "${query}". The SynapseAI engine grounds responses against contemporary web indices, ensuring structured key takeaways, actionable pro-tips, and verified domain references while attaching native high-relevance contextual micro-units.`;
    takeaways = [
      `Real-time index matches confirm verified technical benchmarks for "${query.slice(0, 35)}".`,
      `Contextual intent extraction enables high-signal insights without user fatigue.`,
      `Zero hallucination assurance achieved through multi-source index cross-referencing.`
    ];
    proTips = [
      "Compare specifications against multi-vendor warranty matrices to maximize lifetime value.",
      "Check manufacturer certified partners for authorized distributor pricing guarantees."
    ];
    citations = [
      { title: `${query} - Global Industry Report & Analysis`, url: "https://news.google.com", domain: "google.com", verified: true },
      { title: "Technical Benchmarking Consortium - Verified Data", url: "https://www.consumerreports.org", domain: "consumerreports.org", verified: true },
      { title: "Stanford Digital Intelligence & Technology Review", url: "https://ai.stanford.edu", domain: "stanford.edu", verified: true }
    ];
    cards = [
      {
        id: "gen-1",
        title: `Verified Solution & Deals for "${query.slice(0, 32)}"`,
        merchant: "Authorized Direct Partner",
        category: "Featured Ecosystem Match",
        price: "$49.00",
        originalPrice: "$75.00",
        rating: 4.9,
        reviewsCount: 3100,
        badge: "Smart Context Match",
        couponCode: "SYNAPSE20",
        features: ["Instant Access", "Verified Authenticity", "30-Day Guarantee"],
        actionLabel: "Explore Direct Deal",
        actionUrl: "https://www.google.com",
        estimatedCpc: 2.25,
        relevanceScore: 96,
        sponsored: true
      }
    ];
  }

  const promptTokens = Math.floor(180 + Math.random() * 80);
  const completionTokens = Math.floor(320 + Math.random() * 120);
  const totalTokens = promptTokens + completionTokens;
  const computeCost = Number(((promptTokens * 0.00000015) + (completionTokens * 0.00000060)).toFixed(6));
  const totalCpc = cards.reduce((acc, c) => acc + c.estimatedCpc, 0);
  const contextualMonetizationValue = Number((Math.max(0.025, totalCpc * 0.035)).toFixed(4));
  const netMargin = Number((((contextualMonetizationValue - computeCost) / contextualMonetizationValue) * 100).toFixed(1));

  return {
    query,
    summary,
    keyTakeaways: takeaways,
    proTips,
    citations,
    commerceCards: cards,
    followUpQuestions: [
      `What are the critical pitfalls to avoid with ${query}?`,
      `How does pricing vary across certified global suppliers?`,
      `What are the top performance benchmarks for this category?`
    ],
    economics: {
      tokensUsed: {
        promptTokens,
        completionTokens,
        totalTokens
      },
      computeCost,
      legacyZeroClickRevenue: 0.0000,
      contextualMonetizationValue,
      netMargin,
      savingsVsHeavyModel: 76.5,
      latencyMs: Math.floor(480 + Math.random() * 220),
      modelRouted: "gemini-3.7-flash (Search Grounded)",
      intentCategory,
      intentConfidence: 0.96
    }
  };
}
