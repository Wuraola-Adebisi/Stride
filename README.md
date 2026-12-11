# Stride

Stride is a global fitness preparation platform for people pursuing meaningful physical goals, from their first 5K or boxing fundamentals to strength development and sports performance.

## Product direction

- Goal-led athlete assessment and conservative starting structures
- Contextual AI coaching for training education and preparation
- Food composition lookup using USDA FoodData Central
- Nutrition context for food region, dietary pattern and food avoidances
- Local training log with weekly summaries and conservative review prompts
- Optional athlete profile with sport history, current activity, performance benchmark, training environment and recovery context
- Sport-specific preparation guides for road running, triathlon/Ironman, combat sports, strength/body composition and general sports performance
- Professional discovery marketplace (planned for a later release)

## Current functionality

- Multi-step assessment covering goal, experience, availability, session length, equipment, readiness, optional event format, current baseline and coach access.
- Optional food-region, dietary-pattern and food-avoidance details.
- Goal- and experience-specific weekly training structures.
- Sport-specific guide covering discipline demands, baseline information, preparation phases, professional oversight and key safety limits.
- AI coach interface backed by Gemini when configured.
- Food search backed by USDA FoodData Central when configured.
- Training log for completed sessions, duration, perceived effort, notes and discomfort flags.
- Weekly review summarising sessions, recorded minutes, average effort and changes in recorded duration.
- AI coach can use the optional athlete profile and up to 14 recent training records as additional user-reported context.
- Assessment, athlete profile and training log data are currently stored in browser local storage. They are not synced to an account or database.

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

The AI coach receives the conversation, selected assessment context, optional athlete profile and up to 14 recent user-entered training records when a user sends a message. This can include optional food-region, dietary-pattern and food-avoidance details. Athlete profile fields may include sport background, current activity, weekly training, an optional performance benchmark, training environment, preferred time, sleep range, perceived recovery, life demands and practical constraints. Training records may include session dates, activity descriptions, duration, perceived effort, notes and discomfort flags. Users should not enter information they do not want processed by the AI provider. The current prototype stores assessment details in browser local storage and does not provide account-level data controls or cloud synchronisation.

Weekly comparisons are descriptive and are not validated clinical assessments or training-load prescriptions. Progress records are stored locally in this browser and can be deleted from the progress interface.

The current application has no durable API rate limiting or authentication. Before a public launch, add user authentication, abuse protection and provider usage limits, then review privacy, retention and consent flows.

## Production domain and search indexing

The canonical production domain is `https://usestridelab.com`. The application uses Next.js server-rendered route metadata rather than a hand-authored `index.html`; this allows crawlers to receive page titles, descriptions, canonical URLs, structured data and social metadata in the initial HTML response.

Search-discovery files and metadata:
- `/robots.txt` allows public crawling and blocks API routes.
- `/sitemap.xml` lists the public, indexable pages: the homepage, privacy notice and terms.
- `/llms.txt` provides a concise, factual product description and links for AI systems.
- The root layout publishes Organization, WebSite and SoftwareApplication JSON-LD.
- The homepage, privacy notice and terms have page-specific metadata and canonical URLs.
- The interactive `/app/*` workspace is marked `noindex, nofollow` because it contains user-specific tools and browser-local data.
- A branded Open Graph image, SVG icon and web app manifest are generated by Next.js.

### Connect the domain in Vercel

1. Open the Vercel project connected to this repository and add `usestridelab.com` under Settings → Domains.
2. Add the DNS records Vercel displays at your domain registrar. Vercel commonly uses an A record for the apex and a CNAME for `www`, but use the exact values shown in the project because they can vary.
3. Set `usestridelab.com` as the primary domain and configure `www.usestridelab.com` to redirect to it.
4. Wait for Vercel to verify the records and issue HTTPS. Do not remove existing mail-related MX, SPF, DKIM or DMARC records when editing DNS.
5. Once live, verify `https://usestridelab.com/robots.txt`, `https://usestridelab.com/sitemap.xml` and `https://usestridelab.com/llms.txt`.
6. Add the domain property in Google Search Console, verify ownership using its DNS TXT record, and submit `https://usestridelab.com/sitemap.xml`. Request indexing for the homepage after the deployment is live.

Search engines decide when and whether to index pages. Sitemap submission and crawl permissions do not guarantee rankings or inclusion in AI-generated answers. Keep public pages useful, current and accessible without client-side JavaScript wherever possible.
