# Pexcera Creator Studio

An independent, local-first product concept exploring how an AI educator could move from curriculum opportunity to a validated, submitted, and measurable lesson.

> **Disclaimer:** This is an independent product case study created for an Associate Product Manager application. It is not an official Pexcera product. Opportunity signals, scores, deadlines, creator-fit logic, review scores, submissions, and analytics are illustrative prototype data.

## Product hypothesis

Pexcera publicly invites educators and AI creators to contribute to its open curriculum, earn grants for approved tutorials, receive educator credentials, and gain recognition. The hypothesis behind Creator Studio is that prospective contributors may still struggle to identify valuable gaps, translate expertise into a complete learning experience, anticipate the review bar, and learn from published performance.

The primary persona is **Aisha, an emerging AI educator**: technically credible, time-constrained, motivated by learner impact and teaching recognition, but looking for structured guidance before submitting.

## Core journey

**Discover opportunity → Select topic → Design lesson → Validate quality → Submit → Track performance**

- Personalized dashboard with drafts, submissions, feedback, rewards, and performance
- Searchable, filterable, sortable opportunity map with a disclosed prototype score
- Detailed topic brief, creator fit, rubric, saved state, and draft creation
- Four-step AI Lesson Architect with editable, addable, removable, reorderable sections
- Deterministic Demo AI plus optional lazy WebLLM capability check and fallback
- Learner preview with navigation, progress, code example, quiz, and completion
- Dynamic Content Readiness Score with resolvable recommendations
- Submission confirmation, ownership check, generated ID, timeline, and dashboard status
- Published analytics, seven-day chart, feedback themes, and creator funnel
- Local analytics abstraction, dev event inspector, responsive shell, and Cmd/Ctrl+K search
- Resettable migrated demo data plus loading, empty, error, and not-found states

## Screenshots

![Desktop creator dashboard](public/screenshots/desktop-dashboard.png)

![Mobile opportunity map](public/screenshots/mobile-opportunities.png)

## Architecture

```mermaid
flowchart LR
  UI[Next.js App Router UI] --> State[Client interaction layer]
  State --> DB[(Dexie / IndexedDB)]
  State --> AI{Lesson AI provider}
  AI --> Demo[Deterministic Demo AI]
  AI --> Local[Optional WebLLM / WebGPU]
  Local -->|Unavailable or loading| Demo
  State --> Events[Local analytics abstraction]
  Events --> DB
  Events -. future adapter .-> PH[PostHog]
  DB --> C[creators]
  DB --> O[opportunities + saved]
  DB --> D[lesson drafts]
  DB --> S[submissions + feedback]
  DB --> A[analytics events]
```

## Technology decisions

Versions are the actual installed versions at verification:

| Area | Choice | Version / rationale |
|---|---|---|
| Framework | Next.js App Router | 16.3.2; client boundaries only where browser state is required |
| UI runtime | React / React DOM | 19.2.8 |
| Language | TypeScript | 5.9.3, strict mode |
| Styling | Tailwind CSS | 4.3.3; accessible custom components plus shadcn primitives |
| Persistence | Dexie | 4.4.5; local-first, no account or backend dependency |
| Charts | Recharts | 3.10.1 |
| Forms / schemas | React Hook Form 7.86.0 / Zod 4.4.3 | Included for typed form evolution; direct controlled fields keep this prototype compact |
| Local AI | `@mlc-ai/web-llm` | 0.2.84, lazy-loaded after explicit user intent |
| Testing | Vitest / React Testing Library | Business-logic regression coverage in jsdom |

Typography uses the requested Manrope, Inter, and JetBrains Mono font-family stack without a build-time Google Fonts dependency. System fallbacks preserve offline builds.

## WebLLM fallback behavior

Demo AI is the default and returns a high-quality deterministic lesson fixture quickly. Selecting Local AI checks WebGPU and lazy-loads WebLLM in the browser. The prototype intentionally does not force a large model download: if WebGPU or the module is unavailable, it automatically returns the deterministic result and identifies **Demo AI** as the producer. No API key, paid provider, GPU, or network call is required for the core journey.

## Dexie database design

| Store | Purpose / indexes |
|---|---|
| `creators` | Profile, level, learner reach, rewards, onboarding; `id` |
| `opportunities` | Seeded curriculum map; `id`, `category`, `difficulty` |
| `savedOpportunities` | Persisted creator saves; `opportunityId` |
| `lessonDrafts` | Brief, ordered sections, edits, step and status; `id`, `opportunityId`, `status`, `updatedAt` |
| `submissions` | Generated IDs and status; `id`, `lessonId`, `status` |
| `reviewFeedback` | Reviewer guidance and resolution; `id`, `lessonId`, `resolved` |
| `analyticsEvents` | Local product event log; auto ID, `name`, `timestamp` |

The schema includes migrations `1–2` (migration 2 adds the submission-time index). **Reset demo data** deletes the local database, reopens it, and runs the seed migration.

## Analytics taxonomy

`dashboard_viewed`, `opportunity_searched`, `opportunity_filtered`, `opportunity_viewed`, `opportunity_saved`, `topic_selected`, `lesson_draft_started`, `lesson_structure_generated`, `lesson_section_edited`, `learner_preview_opened`, `readiness_check_run`, `submission_created`, `analytics_viewed`.

Events are written locally with timestamp and optional properties. The development inspector exposes recent events. The small `track()` boundary can later delegate to PostHog without changing feature code.

## Local setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The app seeds IndexedDB on first load. It has no environment variables, external database, authentication service, secrets, or mandatory API.

## Verification

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

Tests cover the disclosed opportunity formula, ranking behavior, readiness completeness, and score degradation when critical content is missing.

## Deployment

1. Import the repository into Vercel, or run `npx vercel`.
2. Keep the default Next.js build command (`npm run build`) and output settings.
3. Configure no environment variables.
4. Verify IndexedDB is allowed by the target browser; data is per browser/device.

The production build can also be self-hosted with `npm run build && npm start`.

## Assumptions and limitations

- Public program terminology and public grant range informed the concept; workflow details are hypotheses.
- Demand, coverage, priority, fit, deadlines, creators, dashboards, funnel, and analytics are illustrative.
- The readiness score is a transparent prototype heuristic, not Pexcera’s rubric or an automated quality verdict.
- Data is local to one browser. There is no collaboration, reviewer console, identity, payout, moderation, or sync.
- Local AI demonstrates provider architecture and safe fallback but avoids mandatory model download.
- Real validation should test the problem with creators, calibrate checks with reviewers, and measure learner outcomes.

## Public references

- [Pexcera](https://pexcera.com/)
- [EduCreator Program](https://pexcera.com/contribute)
- [EduCreator Guide](https://pexcera.com/help/article/educreator-creator-program-guide)
- [Yuvraj Prajapat](https://www.linkedin.com/in/yuvrajprajapat/)

Public information was used only as research context. No proprietary content, private metrics, internal process claims, testimonials, partnerships, or revenue claims are included.
