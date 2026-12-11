# Stride

Stride is a global fitness preparation platform for people pursuing meaningful physical goals, from their first 5K or boxing fundamentals to strength development and sports performance.

## Product direction

- Goal-led athlete assessment and conservative starting structures
- Contextual AI coaching for training education and preparation
- Food composition lookup using USDA FoodData Central
- Nutrition context for food region, dietary pattern and food avoidances
- Progress tracking and adaptive weekly reviews (next development stage)
- Professional discovery marketplace (planned for a later release)

## Current functionality

- Multi-step assessment covering goal, experience, availability, session length, equipment and readiness.
- Optional food-region, dietary-pattern and food-avoidance details.
- Goal- and experience-specific weekly training structures.
- AI coach interface backed by Gemini when configured.
- Food search backed by USDA FoodData Central when configured.
- Assessment data is currently stored in browser local storage. It is not synced to an account or database.

## Configure integrations

Copy `.env.example` to `.env.local` and add the keys:

```bash
GEMINI_API_KEY=your_gemini_api_key
GEMINI_MODEL=gemini-2.5-flash
USDA_FDC_API_KEY=your_fooddata_central_api_key
```

- Create a Gemini API key in Google AI Studio.
- Request a free API key from USDA FoodData Central.
- Keep both values server-side. Never use a `NEXT_PUBLIC_` prefix for secrets.
- Without the keys, the interfaces explain that the service is not configured; they do not fabricate results.

## Getting started

```bash
npm install
cp .env.example .env.local
npm run dev
```

Run checks before deploying:

```bash
npm run typecheck
npm run build
```

## Stack

- Next.js App Router
- React + TypeScript
- Tailwind CSS
- Gemini API (optional server-side integration)
- USDA FoodData Central (optional server-side integration)

## Safety and data handling

Stride is a fitness education product, not a medical service. It does not diagnose, provide medical clearance, calculate an ideal body weight or prescribe clinical nutrition. High-risk endurance and combat-sport preparation require qualified in-person oversight.

The AI coach receives the conversation and selected assessment context when a user sends a message. This can include optional food-region, dietary-pattern and food-avoidance details. Users should not enter information they do not want processed by the AI provider. The current prototype stores assessment details in browser local storage and does not provide account-level data controls or cloud synchronisation.

The current application has no durable API rate limiting or authentication. Before a public launch, add user authentication, abuse protection and provider usage limits, then review privacy, retention and consent flows.
