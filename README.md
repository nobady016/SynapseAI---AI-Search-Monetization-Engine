# SynapseAI — Next-Gen AI Search & Contextual Monetization Engine

SynapseAI is a production-grade full-stack prototype engineered to address the **$175B Zero-Click AI Search Monetization & Compute Explosion Crisis**. It integrates real-time intent extraction, dynamic model routing (Gemini 3.7 Flash), contextual micro-commerce insertion, and live token-level query economics.

---

## 🧪 Reproducible Testing Instructions

Follow these step-by-step instructions to verify and test all features of the application.

### 1. Prerequisites
- **Node.js**: v18.0.0 or higher
- **Package Manager**: `npm`, `pnpm`, or `bun`
- **Environment**: Modern Chromium-based or WebKit browser

### 2. Installation & Setup
1. **Clone or Download** the project repository.
2. **Install Dependencies**:
   ```bash
   npm install
   ```
3. **Environment Configuration**:
   Create a `.env` file in the root directory (or copy `.env.example`):
   ```bash
   cp .env.example .env
   ```
   Add your Gemini API Key (optional — the engine includes resilient fallback data for offline evaluation):
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   ```

### 3. Running the Application
Start the development server:
```bash
npm run dev
```
Open your browser and navigate to: `http://localhost:3000`

---

## 🔍 Test Scenarios & Verification Matrix

### Test Scenario A: Grounded AI Search & Intent Classification
1. Go to the **AI Search Engine** tab.
2. Select one of the preset quick chips or type a query:
   - *Example Commercial Research:* `Best noise cancelling headphones for coding & flights`
   - *Example Transactional:* `Cheapest direct flights from NYC to Tokyo in May`
   - *Example Enterprise B2B:* `Top CRM software for 50-person startup with pricing`
3. Click **Search** or press **Enter**.
4. **Expected Result**:
   - The engine displays a structured AI synthesis with **Key Takeaways**, **Pro Tips**, and verified **Source Citations**.
   - Intent badge updates dynamically (e.g., `Commercial Research 96% confidence`).

### Test Scenario B: Contextual Micro-Commerce & Native Monetization
1. Inspect the right-hand column after any search.
2. Verify that **Contextual Micro-Units** (e.g., product/service cards with discount badges, price comparisons, and coupon codes) appear natively matched to query intent.
3. Click on **Compare & Buy** or **Unlock Offer** on any card.
4. **Expected Result**:
   - The interactive **Zero-Click Instant Checkout & Deal Activation** modal opens.
   - Micro-conversion CPC telemetry is tracked and reflected in the top KPI bar.

### Test Scenario C: Real-Time Unit Economics & Token Inspector
1. Switch to the **Economics Inspector** tab (or click *View Full Economics Breakdown*).
2. Review the live telemetry data:
   - **Prompt & Output Tokens** calculated in real-time.
   - **Compute Inference Cost** (~$0.0018).
   - **Net Search Unit Margin** (+96.7% vs legacy zero-click search).
3. Interact with the **1 Million Searches Scale Model** chart powered by Recharts to compare traditional search vs unmonetized AI vs SynapseAI.

### Test Scenario D: Google Executive Pitch & Technical Blueprint
1. Click the **"Google Executive Pitch"** button in the header.
2. Review the slide deck detailing the architectural defense against zero-click revenue cannibalization.
3. Switch to the **Architecture** tab in the main navigation to inspect the end-to-end data pipeline (User Query $\rightarrow$ Fast Intent Classifier $\rightarrow$ Gemini 3.7 Flash Grounding $\rightarrow$ Contextual Micro-Commerce Engine $\rightarrow$ Revenue Attribution).

---

## 🏗️ Build & Production Verification
To ensure production readiness and static typing compliance:
```bash
# Run TypeScript compilation & lint check
npm run lint

# Compile production bundle
npm run build

# Start production server
npm run start
```

---

## 📂 Project Architecture
```
├── server.ts                  # Express backend proxy, Gemini grounding, & telemetry tracking
├── src/
│   ├── App.tsx                # Main state manager & tab router
│   ├── types.ts               # Strict TypeScript definitions for query economics & commerce
│   ├── fallbackData.ts        # Resilient offline evaluation dataset
│   └── components/
│       ├── Navbar.tsx                 # Header navigation & pitch launcher
│       ├── ExecutiveKpiBar.tsx        # Real-time search margin & revenue bar
│       ├── AnswerSummary.tsx          # Grounded AI synthesis with citations
│       ├── CommerceCardList.tsx       # Contextual micro-ad units
│       ├── EconomicsInspector.tsx     # Token economics & Recharts scale simulator
│       ├── GoogleExecutivePitchModal.tsx # Executive case study & strategy deck
│       └── ArchitectureView.tsx       # System sequence diagrams & pipeline blueprint
└── metadata.json              # Platform capabilities & configuration
```
