# Hamid Shoukat — Frontend Developer Portfolio

## Project overview

This Next.js portfolio presents Hamid Shoukat's frontend work, project case
studies, learning notes, interactive interface examples, and an AI chat about
the portfolio. It is designed to make project contributions and product
functionality easy to explore while keeping the descriptions grounded in the
work that was actually done.

## Live demo

[https://hamid-shoukat.vercel.app/](https://hamid-shoukat.vercel.app/)

## Screenshots

There are no genuine project screenshots in the repository yet. Add reviewed
screenshots captured from the running site at these suggested paths:

- `docs/screenshots/homepage.png`
- `docs/screenshots/ai-chat.png`
- `docs/screenshots/experience.png`

No placeholder or unrelated images are embedded here. Add a Markdown image
only after the corresponding screenshot exists in the repository.

## Features

- **Signature shader hero:** a custom GLSL/WebGL aurora on the homepage with
  subtle pointer response, reduced-motion support, and a CSS gradient fallback.
- **Project work and case studies:** `/work` distinguishes Hamid's MedNoviAI
  patient-side contributions from the wider project and describes FocusBoard
  as a local-first planner.
- **AI portfolio chat:** `/chat` streams Google Gemini responses and can search
  a small, static set of verified project records.
- **Interactive 3D workspace:** `/experience` presents a procedural Three.js
  workspace with controls and loading/WebGL fallbacks.
- **Accessible interface examples:** `/playground` and
  `/playground/buttons` demonstrate interactive UI patterns.
- **Portfolio pages:** `/about`, `/contact`, and `/notes`, with optional
  browser-visible booking link and an optional CV file when supplied.
- **Health endpoint:** `/health`.

## Technology stack

Versions below are the versions/ranges declared in `package.json`; the npm
lockfile pins the resolved dependency tree.

| Technology | Package/version |
| --- | --- |
| Next.js App Router | `next` `^15.5.29` |
| React | `react` / `react-dom` `^19.0.0` |
| TypeScript | `typescript` `^5.7.2` |
| Tailwind CSS | `tailwindcss` `^3.4.16` |
| Vercel AI SDK | `ai` `4.3.19`; `@ai-sdk/react` `1.2.12` |
| Google Gemini provider | `@ai-sdk/google` `1.2.22` |
| Zod | `zod` `3.25.76` |
| 3D rendering | `@react-three/fiber` `^9.8.2`; `three` `^0.187.0` |
| Unit/component tests | `vitest` `5.1.1`; `@testing-library/react` `16.3.3` |
| Browser tests | `@playwright/test` `1.65.1` |
| Deployment analytics | `@vercel/analytics` `^2.0.1` |

The project is deployed on Vercel. The repository does not include Vercel
account or project settings.

## Getting started

### Prerequisites

- Node.js **22.22.2**, matching the version pinned in GitHub Actions.
- npm (the repository includes `package-lock.json`).

The root `package.json` does not declare an `engines` range. Node 22.22.2 is
the project's tested CI baseline.

### Install and run

```bash
git clone https://github.com/Hamid839/frontend-ai-capstone.git
cd frontend-ai-capstone
npm ci
```

Copy the example environment file. In PowerShell:

```powershell
Copy-Item .env.example .env.local
```

In the copied `.env.local`, set `GOOGLE_GENERATIVE_AI_API_KEY` to your own
Google AI Studio API key if you want to use `/chat`. Do not commit `.env.local`
or put the key in any `NEXT_PUBLIC_` variable. The portfolio pages work without
the key; the chat endpoint returns a configuration error until one is set.

Optionally set `NEXT_PUBLIC_BOOKING_URL` to an absolute `http://` or `https://`
booking page. It is public site configuration, not a secret. Unsafe or invalid
values are not rendered as links.

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment variables

| Variable | Purpose | Required |
| --- | --- | --- |
| `GOOGLE_GENERATIVE_AI_API_KEY` | Server-side Google Gemini credential for the chat API. **Secret; never prefix with `NEXT_PUBLIC_`.** | Required to use AI chat; other portfolio pages do not need it. |
| `GOOGLE_MODEL` | Server-side Gemini model override. Defaults to `gemini-3.8-flash`. | No |
| `NEXT_PUBLIC_BOOKING_URL` | Optional public booking URL rendered as a link. Only absolute HTTP(S) URLs are accepted. | No |
| `NODE_ENV` | Next.js runtime mode, such as development or production. Set by Next.js. | Do not configure manually |
| `CI` | Enables CI-specific Playwright behavior. Set by the CI runner. | Do not configure manually |
| `PLAYWRIGHT_BASE_URL` | Optional Playwright base URL override; defaults to `http://127.0.0.1:3000`. | No |

`.env.example` contains placeholders only. Keep real credentials in `.env.local`
for local development and in the appropriate server-side Vercel environment
settings for deployments.

## Available scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Next.js development server. |
| `npm run build` | Create the optimized production build. |
| `npm run start` | Serve a previously built production application. |
| `npm run lint` | Run the configured Next.js lint command. |
| `npx tsc --noEmit` | Type-check the project without emitting JavaScript. |
| `npm run test` | Start Vitest in watch mode. |
| `npm run test:run` | Run the complete Vitest suite once. |
| `npm run test:e2e` | Run the Playwright end-to-end suite. |

The Playwright configuration targets Chromium. Locally it builds and starts the
production app; CI runs the build as a separate step and starts that build for
the browser tests.

## Architecture overview

- `src/app/` contains App Router pages, the root layout, global styles, and
  `src/app/api/chat/route.ts`.
- `src/components/` contains shared navigation, chat UI, the homepage shader,
  and the 3D experience components.
- `src/components/chat/ChatInterface.tsx` uses `useChat` from `@ai-sdk/react`
  and submits conversation messages to `/api/chat`.
- `src/lib/ai/config.ts` holds the Gemini model, system prompt, and chat limits.
- `src/lib/ai/tools/search-portfolio-projects.ts` defines the bounded project
  search tool and its static portfolio records.
- `src/app/api/chat/route.test.ts`, component `__tests__` directories, and
  `e2e/` contain API, component, and browser tests.
- `src/components/home/SignatureShader.tsx` contains the homepage WebGL
  lifecycle and GLSL shader. `docs/FE-AA3-SHADER.md` explains its implementation.
- `src/components/experience/` contains the separate React Three Fiber
  experience documented in `docs/FE-AA2-3D-EXPERIENCE.md`.

The chat request lifecycle is:

**Browser chat → `/api/chat` → bounded body and message validation → Gemini
streaming → optional portfolio search tool → streamed response to the browser.**

```mermaid
flowchart LR
    User[Visitor] --> UI[ChatInterface]
    UI -->|POST messages| API["/api/chat"]
    API -->|Validate size and text| Limits[Request limits]
    Limits -->|Server-side credential| Gemini[Google Gemini]
    Gemini -->|Optional tool call| Tool[searchPortfolioProjects]
    Tool -->|Static project records| Records[MedNoviAI and FocusBoard]
    Records --> Gemini
    Gemini -->|AI SDK data stream| API
    API -->|Stream| UI
```

## AI integration and tool grounding

The chat uses Google Gemini through `@ai-sdk/google` and the Vercel AI SDK
(`ai` / `@ai-sdk/react`). The default model is `gemini-3.8-flash`; deployments
can override it with the server-side `GOOGLE_MODEL` setting. The API key remains
server-side. `streamText` streams the response in the data-stream format
consumed by `useChat`.

When a project lookup is useful, the model may call
`searchPortfolioProjects`. This tool does **not** search the internet, run
arbitrary code, or access a database. It searches static records for the
MedNoviAI patient-side contribution and FocusBoard. It normalizes query terms
and ranks records by keyword overlap:

- Query length is 2–100 characters.
- The tool defaults to three results and allows at most five.
- Results come only from the records in
  `src/lib/ai/tools/search-portfolio-projects.ts`.

The system prompt instructs Gemini to ground project claims in its instructions
and verified tool results, avoid undocumented contributions or outcomes, and
not claim internet access. This is a prompt-level guardrail, not a guarantee
that a generative model can never make an inaccurate statement.

The API also applies per-request caps: 64 KiB of request bytes, 20 messages,
2,000 characters per message, 10,000 combined conversation characters, at most
512 generated tokens, and a 30-second route duration. These caps limit an
individual request; they are **not** a guaranteed per-IP or distributed
request-frequency quota. The chat UI prevents submissions that exceed the
message or combined-text limits and advises refreshing to start a new
conversation; conversation history is held in the browser's chat state.
The tool returns structured project records, but the assistant response itself
is streamed free text rather than a schema-validated JSON object. The route
maps provider stream failures to a generic message and has a 30-second
platform duration cap; a live provider timeout response has not been verified.

## Technical decisions

- **Next.js App Router:** pages and the chat API share one Next.js application.
- **Server-side credentials:** Gemini credentials are read only by the API
  route; public booking configuration is separate.
- **Bounded project search:** a static, limited tool returns only project facts
  curated in the repository.
- **Streaming:** the chat uses the existing AI SDK data-stream response format
  and limits both generation steps and output tokens.
- **Custom shader:** the homepage shader uses a small WebGL implementation, a
  capped device-pixel ratio, and a static CSS fallback. Reduced-motion users
  do not run the continuous shader animation.
- **3D experience:** the Three.js route is dynamically loaded near the
  viewport and has non-WebGL fallbacks. See
  `docs/FE-AA2-3D-EXPERIENCE.md`.

## Testing and quality checks

Run the unit/component tests, type check, lint, and production build with:

```bash
npm run test:run
npx tsc --noEmit
npm run lint
npm run build
```

Run the browser suite with:

```bash
npm run test:e2e
```

Vitest covers API validation and UI/component behavior. Playwright covers
selected chat and 3D experience flows in Chromium; the chat API is mocked in
the chat browser test, so that test does not verify a live Gemini credential or
provider response. GitHub Actions runs TypeScript, lint, Vitest, a production
build, and the existing Chromium tests on Node 22.22.2.

### Current final-submission verification

Verified on 2026-12-02 in the repository worktree:

- Local runtime: Node.js 26.13.1; GitHub Actions pins Node.js 22.22.2.
- `npx tsc --noEmit`: passed.
- `npm run lint`: passed with no ESLint warnings or errors.
- `npm run test:run -- --maxWorkers=1 --no-file-parallelism`: 11 test files
  and 52 tests passed.
- `npm run build`: passed and generated 16 static routes. Four routes exceeded
  60 seconds on their first local generation attempt and completed on retry.
- `npm run test:e2e -- --workers=1`: 5 Chromium tests passed.
- Coverage: not measured; neither `@vitest/coverage-v8` nor
  `@vitest/coverage-istanbul` is installed.

A default-parallel Vitest attempt timed out starting four workers after 28
tests passed; the single-worker rerun passed the full suite. An earlier build
and lint overlap logged a transient ESLint plugin `EIO` read error; final
serial lint and build commands passed.

Vitest and Playwright counts are automated software-verification evidence,
not course evaluation scores. The Playwright chat test mocks `/api/chat`,
so it does not verify a live Gemini account or provider response.

#### Production Lighthouse and axe evidence (2026-12-02)

Real Lighthouse CLI runs against the production homepage:

| Profile | Performance | Accessibility | Best Practices | SEO |
| --- | ---: | ---: | ---: | ---: |
| Mobile | 73 | 100 | 100 | 100 |
| Desktop | 95 | 100 | 100 | 100 |

axe-core 4.14.0 scanned Home, Work, Chat, and Experience using WCAG 2 A/AA,
WCAG 2.1 A/AA, and best-practice rules. Production findings were one moderate
`landmark-unique` violation on Work and one serious
`label-content-name-mismatch` violation on the Experience rotation buttons.
The final built local app reported zero violations on all four pages after
distinct Work case-study names and removal of the mismatched button
`aria-label`s. These fixes are not deployed yet. Color contrast was marked
incomplete on Home and Experience in both scans, and `aria-prohibited-attr`
was incomplete on Experience, so manual contrast and attribute review remain
pending; the Lighthouse score is not a WCAG conformance claim.

The audit evidence and findings are summarized in
[`docs/SHIP-IT-CAPSTONE.md`](docs/SHIP-IT-CAPSTONE.md). The release checklist,
production smoke-test notes, environment-variable verification, monitoring
limitations, and rollback procedure are in
[`docs/DEPLOYMENT_CHECKLIST.md`](docs/DEPLOYMENT_CHECKLIST.md).

Automated checks do not replace manual testing. In particular, verify real
provider configuration, mobile Safari and other browsers, keyboard/focus
behavior, reduced motion, WebGL fallback, and hidden-tab pause/resume.

A local 320px browser check found no horizontal overflow on Home, Work, Chat,
or Experience. With reduced motion enabled, the homepage shader canvas had
`display: none`. These checks do not replace cross-device or assistive-
technology testing.

## V2 Evaluation

### Evaluation objective

The implemented agent currently evaluated in this repository is the
**portfolio AI assistant** on `/chat`. It is intended for visitors, recruiters,
and hiring managers who need concise answers about Hamid's frontend work.
The assistant is expected to stay grounded in curated portfolio records and
avoid fabricating experience or outcomes.

A separate `DevApply` job-application agent is specified in
[`docs/FL-06-personal-agent-design.md`](docs/FL-06-personal-agent-design.md),
but it is not implemented in this Next.js repository. Its build log remains
pending in [`docs/FL-07-build-log.md`](docs/FL-07-build-log.md).

### Evaluation method

No official V2 agent-evaluation dataset, rubric, prompt set, or evaluator
report is stored in the repository. The six DevApply test prompts in
`docs/FL-06-personal-agent-design.md` are design specifications, not completed
evaluation runs. The build log lists all six scenarios as pending and does not
contain run transcripts or pass/fail evidence.

The existing automated evidence instead verifies software behavior:

- Vitest tests API validation and React UI behavior.
- Playwright Chromium tests cover the chat and 3D experience flows.
- The chat Playwright test mocks `/api/chat`, so it does not test a live Gemini
  provider.
- TypeScript and the production build validate compilation and route generation.

### Actual results

No actual agent V2 evaluation result is available. Counts, percentages, and
success examples for an agent cannot be reported without a completed
evaluation dataset and recorded outcomes.

The verified software-test results on 2026-12-02 were:

| Check | Actual result |
| --- | --- |
| Vitest | 10 test files passed, 51 tests passed |
| Playwright Chromium | 5 tests passed |
| TypeScript | `npx tsc --noEmit` passed |
| Production build | `npm run build` passed; 16 static pages generated |
| Lint | Not completed due to a local Windows `node_modules` I/O error |

These results are software checks, **not** an agent accuracy or V2 course
evaluation score.

### Representative successful software cases

- Invalid chat requests and API validation are exercised by
  [`src/app/api/chat/route.test.ts`](src/app/api/chat/route.test.ts).
- Chat interface error, retry, empty, streaming, stop, and project-card states
  are exercised by component tests under
  [`src/components/chat/__tests__/`](src/components/chat/__tests__/).
- The Playwright chat test verifies the empty-state-to-send UI flow with a mocked
  API.
- Playwright 3D tests verify controls, fallback semantics, mobile overflow, and
  work-page navigation.

### Failed or partial cases

- No agent V2 prompt failures or successful cases can be claimed because no
  agent evaluation run is present.
- Local lint is currently partial: it failed while loading an installed ESLint
  plugin, not on a reported source lint violation.
- Real-provider chat behavior is untested.
- No completed cross-browser, real-device, accessibility, performance,
  Lighthouse, or WAVE report is stored.

### Changes and limitations

The repository has implemented request limits and a bounded static project
search, but no documented v1-to-v2 agent evaluation records its improvement
between versions. The pending evaluation document is
[`docs/final-submission/V2-EVALUATION.md`](docs/final-submission/V2-EVALUATION.md).
Official V2 evidence still needs an exact dataset or prompt set, run transcripts,
pass/fail labels, the evaluator or rubric, the V2 date, and baseline/V2
comparison results.

## Deployment

The repository is a Next.js application and can be imported into Vercel using
the platform's detected Next.js settings. The repository does not specify the
Vercel project name, production branch, account, or dashboard configuration;
confirm those in the Vercel project before release.

Set `GOOGLE_GENERATIVE_AI_API_KEY` as a **server-side** environment variable
for each Vercel environment where the chat should work. Set
`GOOGLE_MODEL` only when overriding the default. Set
`NEXT_PUBLIC_BOOKING_URL` only when the optional booking link is wanted; it is
public and must not contain credentials. Redeploy after changing deployment
environment variables so the new build uses the configuration. Preview and
production behavior depends on the environment/branch settings configured in
the Vercel dashboard.

The existing `/health` page is server-rendered HTML that checks an external
`httpbin.org` fetch; it is not a dedicated machine-readable readiness endpoint
and does not verify Gemini availability. Vercel settings, production
environment-variable values/scopes, and the active deployment commit were not
verified from this repository. Follow
[`docs/DEPLOYMENT_CHECKLIST.md`](docs/DEPLOYMENT_CHECKLIST.md) for release and
rollback checks.

## How AI tools were used

AI assistants were used as development aids for code exploration,
implementation suggestions, debugging, test development, documentation, and
review. Their output was treated as a proposal: project code and claims were
checked against the repository, and changes were verified with the available
type, test, lint, build, and browser checks. The project owner remains
responsible for decisions, integration, and the resulting code.

## Known limitations

- There is no shared rate-limiting service or guaranteed per-IP request quota.
  Input and output limits reduce per-request exposure but cannot prevent
  repeated public requests or guarantee a maximum bill.
- No Vitest coverage provider is installed, so a component coverage percentage
  has not been measured.
- Chat availability and cost depend on Google's service, model availability,
  and the configured API account.
- The model can still produce inaccurate answers; the search tool only grounds
  lookups in its small static project dataset.
- Browser verification is currently configured for Chromium only. Other
  browsers, mobile Safari, real-device shader performance, and some manual
  accessibility checks still need verification.
- No external error-monitoring or alerting service was verified. Vercel
  Analytics appears in the application layout, but dashboard activation was
  not verified.
- No genuine screenshots or CV PDF are currently included. Add only reviewed
  screenshots or a verified CV asset; do not use placeholders as evidence.
