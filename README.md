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

Stride Coach uses a rules-based guidance engine. It selects responses using the latest message and available assessment, athlete-profile and training-log context. It is not a generative AI service and does not send this information to an external AI provider.

Food search uses a food catalogue maintained in the application. Nutrition figures are estimates; actual values vary by brand, variety, recipe, preparation and serving size. Food search does not call an external food database.

## Data handling

Assessment, athlete-profile and training-log information is saved in browser local storage. It is not synchronised to a user account or cloud database. When a user sends a coach message, the message and relevant context are sent to Stride's server to select a response. Food search terms are also processed by Stride's server. The coach and food-search routes do not send this information to external AI or food-data providers.

Users can edit their profile, delete individual training records, or clear Stride's locally stored data through browser site settings. See the [Privacy Notice](https://usestridelab.com/privacy).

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

No environment variables or external API keys are required for the current coach and food-search functionality.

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
- Rules-based coach guidance
- Application-managed food catalogue

## Safety

Stride provides general fitness information. It does not diagnose conditions, provide medical clearance, prescribe rehabilitation or provide clinical nutrition advice. High-risk endurance events and combat-sport competition require qualified, sport-specific coaching and appropriate healthcare oversight.

Training structures are starting points to review against the user's experience, equipment, environment and recovery. Weekly progress summaries describe user-recorded activity; they are not clinical assessments or validated training-load prescriptions.

## Operations

The API routes are publicly accessible and currently have no user authentication or durable rate limiting. Add abuse protection and request limits before directing substantial public traffic to the endpoints.

## Search and metadata

The canonical domain is [https://usestridelab.com](https://usestridelab.com).

- `/robots.txt` allows public crawling and blocks API routes.
- `/sitemap.xml` lists the homepage, privacy notice and terms.
- `/llms.txt` describes the product and links to its public pages.
- Public pages have route-specific metadata and canonical URLs.
- The interactive `/app/*` workspace is marked `noindex, nofollow`.
- The root layout publishes Organization, WebSite and SoftwareApplication structured data.
