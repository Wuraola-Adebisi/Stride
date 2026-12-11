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
- Guided coach interface using built-in, context-aware response templates. It does not call a live AI model.
- Food search backed by a small built-in reference catalogue with illustrative nutrient estimates.
- Training log for completed sessions, duration, perceived effort, notes and discomfort flags.
- Weekly review summarising sessions, recorded minutes, average effort and changes in recorded duration.
- Guided coach responses can take the optional athlete profile and up to 14 recent training records into account as additional user-reported context.
- Assessment, athlete profile and training log data are currently stored in browser local storage. They are not synced to an account or database.

## Current integrations

Stride currently runs without external API keys. The coach selects built-in educational guidance responses using the latest user message and available assessment/progress context. Food search uses a small built-in catalogue with illustrative average nutrient values. These are temporary product-development implementations, not a live generative AI coach or a verified food-composition database. No external AI or food-data API is called by these two features.

## Getting started

```bash
npm install
npm run dev
```

Run checks before deploying:

```bash
npm run typecheck
npm run build
```

## Design system

- Type: Geist Sans (installed from the `geist` package, so no font request leaves the site). Headlines use the `.display` and `.heading` classes in `app/globals.css`.
- Colour: primitives and semantic roles live in `app/globals.css` as RGB channels. `tailwind.config.ts` exposes the roles (`ground`, `surface`, `ink`, `muted`, `faint`, `line`, `field`, `brand`, `signal`, `night`, `caution`). Components use role names only. Every text role passes 4.5:1 on every surface.
- Shape: `rounded-field` (12px), `rounded-card` (20px), `rounded-panel` (28px) and pills.
- Photos: Unsplash images, listed once in `lib/media.ts`. Change an id there to swap a photo everywhere.
- Shared pieces: `components/site-header.tsx`, `components/site-footer.tsx`, `components/workspace-nav.tsx` (added to every `/app` page by `app/app/layout.tsx`).

## Stack

- Next.js App Router
- React + TypeScript
- Tailwind CSS
- Geist Sans via the `geist` package
- Built-in guided response logic (temporary; no external AI provider)
- Built-in food reference catalogue (temporary; estimates only)

## Safety and data handling

Stride is a fitness education product, not a medical service. It does not diagnose, provide medical clearance, calculate an ideal body weight or prescribe clinical nutrition. High-risk endurance and combat-sport preparation require qualified in-person oversight.

The current guided coach processes the latest message and available assessment, athlete profile and training-log context on Stride's server to select a built-in response. It does not currently transmit those details to an external AI provider. Athlete profile fields may include sport background, current activity, weekly training, an optional performance benchmark, training environment, preferred time, sleep range, perceived recovery, life demands and practical constraints. Training records may include session dates, activity descriptions, duration, perceived effort, notes and discomfort flags. The current prototype stores assessment details in browser local storage and does not provide account-level data controls or cloud synchronisation.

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
