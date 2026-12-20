# Stride

Stride helps people prepare for fitness goals with training structures, sport-specific guidance, nutrition references and progress tracking. It supports goals across running, strength, combat-sport fitness and general sports performance.

## Features

- Goal and readiness assessment covering experience, availability, session length, equipment and event context.
- Weekly training structures based on the selected goal and experience level.
- Sport guides for road running, triathlon/Ironman, combat sports, strength/body composition and general sports performance.
- Stride Coach for guidance on training structure, nutrition around sessions, recovery and weekly routines.
- Food library with estimated energy, protein, carbohydrate and fat values for listed foods.
- Training log for completed sessions, duration, perceived effort, notes and discomfort flags.
- Weekly summaries of recorded sessions, minutes, average effort and changes in recorded duration.
- Optional athlete profile covering sport background, current activity, performance references, training environment and recovery context.

## How the coach and food library work

Stride Coach runs in three layers:

1. **Deterministic safety screen.** Every message is checked first for chest or heart symptoms, injury, concussion, disordered eating, self-harm and rapid weight-cut methods. A match returns a fixed reply that points to a qualified professional. No model is called (`lib/coach/safety.ts`).
2. **Amazon Bedrock model path (optional).** When `BEDROCK_MODEL_ID` and `BEDROCK_REGION` are set, the coach calls the Bedrock Converse API with a scoped system prompt, the person's assessment, profile and recent log as delimited data, an output cap and a 15 second timeout. An Amazon Bedrock Guardrail is applied when `BEDROCK_GUARDRAIL_ID` is set (`lib/coach/bedrock.ts`).
3. **Rules-based fallback.** With no model configured, or if a model call fails, built-in rules select a response (`lib/coach/rules.ts`).

Each reply is labelled in the UI as AI-assisted, guided or a safety check. The About page, Privacy Notice and `/llms.txt` read `lib/ai-status.ts`, so public copy describes what the deployment actually does and cannot claim AI when it is off.

Food search uses a food catalogue maintained in the application (`lib/foods.ts`). Nutrition figures are estimates; actual values vary by brand, variety, recipe, preparation and serving size. Food search does not call an external food database.

## Data handling

Assessment, athlete-profile and training-log information is saved in browser local storage. It is not synchronised to a user account or cloud database. When a user sends a coach message, the message and relevant context are sent to Stride's server. If the Bedrock path is enabled they are forwarded to Amazon Bedrock in the configured region; the server does not store conversations. Food search terms are processed by Stride's server only.

Users can edit their profile, delete individual training records, or clear Stride's locally stored data through browser site settings. See the [Privacy Notice](https://www.usestridelab.com/privacy).

## Getting started

Requirements: Node.js and npm.

```bash
git clone https://github.com/Wuraola-Adebisi/Stride.git
cd Stride
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Run checks before deploying:

```bash
npm run typecheck
npm run build
```

No environment variables are required. See `.env.example` for the optional Amazon Bedrock settings.

## Design system

- Type: Geist Sans from the `geist` package. Headlines use the `.display` and `.heading` classes in `app/globals.css`.
- Colour: semantic roles are defined in `app/globals.css` and exposed through `tailwind.config.ts`.
- Shape: `rounded-field`, `rounded-card`, `rounded-panel` and pill styles.
- Photos: image references are maintained in `lib/media.ts`.
- Shared components: `components/site-header.tsx`, `components/site-footer.tsx` and `components/workspace-nav.tsx`.

## Stack

- Next.js App Router
- React and TypeScript
- Tailwind CSS
- Geist Sans
- Amazon Bedrock (optional) with rules-based fallback for the coach
- Application-managed food catalogue

## Safety

Stride provides general fitness information. It does not diagnose conditions, provide medical clearance, prescribe rehabilitation or provide clinical nutrition advice. High-risk endurance events and combat-sport competition require qualified, sport-specific coaching and appropriate healthcare oversight.

Training structures are starting points to review against the user's experience, equipment, environment and recovery. Weekly progress summaries describe user-recorded activity; they are not clinical assessments or validated training-load prescriptions.

## Operations

The API routes are publicly accessible with no user authentication. They have per-IP in-memory rate limits (`lib/rate-limit.ts`) that are per server instance, so on serverless hosting they slow abuse but are not a global cap. Move to a shared store and set an AWS budget alarm on the Bedrock account before directing substantial traffic to the coach.

## Search and metadata

The canonical domain is [https://www.usestridelab.com](https://www.usestridelab.com).

- `/robots.txt` allows public crawling and blocks API routes.
- `/sitemap.xml` lists the homepage, about page, privacy notice and terms.
- `/llms.txt` is generated from the live AI configuration and links to the public pages.
- Public pages have route-specific metadata and canonical URLs.
- The interactive `/app/*` workspace is marked `noindex, nofollow`.
- The root layout publishes Organization, WebSite and SoftwareApplication structured data.
