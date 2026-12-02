# Ship It — Capstone Reflection

## What was hardest, and why?

One of the hardest parts of this project was bringing the AI integration into a real frontend application without treating it as a simple chatbot. The assistant needed to understand the purpose of the portfolio, retrieve relevant project information, and provide useful responses without inventing my contributions.

I also had to think beyond the successful response. API failures, invalid input, loading states, request limits, and deployment configuration all affect the experience. Making the application reliable required attention to both the frontend and the server-side AI route.

Testing and production readiness were another challenge. A feature working locally does not automatically mean it is reliable for visitors. I needed to consider automated tests, accessibility, performance, deployment configuration, and documentation.

## What would I do differently next time?

I would define the testing and accessibility strategy earlier rather than leaving some verification until the final production stage.

I would also establish measurable acceptance criteria for important user journeys before implementation. That would make it easier to identify missing coverage, evaluate changes, and avoid relying on visual inspection alone.

For AI features, I would plan the evaluation dataset and failure scenarios alongside the initial prompt and tool design.

## One thing I learned that surprised me

I learned that integrating an AI model is only one part of building a useful AI-powered product.

The surrounding engineering decisions matter just as much: deciding what information the model can access, validating requests, handling failures, presenting responses accessibly, limiting resource usage, and making the application understandable to another developer.

The most valuable lesson was that shipping means taking responsibility for the entire experience, not just making the main feature work.

## Project brief and links

This project is an AI-enhanced developer portfolio for visitors, recruiters,
and hiring managers to explore Hamid Shoukat's frontend work. It combines
Next.js portfolio pages, case studies, interactive UI examples, a server-side
Gemini chat grounded in a bounded set of verified project records, and a
procedural 3D workspace with static fallbacks.

- Production: https://hamid-shoukat.vercel.app/
- Repository: https://github.com/Hamid839/frontend-ai-capstone
- Audit date: 2026-12-02

## Requirement and evidence matrix

| Requirement | Evidence in this repository | Finding/status |
| --- | --- | --- |
| Accessible, performant components | `src/app/layout.tsx`, `src/components/Header.tsx`, `src/components/chat/ChatInterface.tsx`, `src/components/home/SignatureShader.tsx`, `src/components/experience/ExperienceLoader.tsx`, `src/components/experience/ExperienceControls.tsx`, `src/playground/components/Modal.tsx` | Focus styles, chat announcements, reduced-motion handling, deferred 3D, and fallbacks exist. axe findings prompted unique Work case-study landmark names and removal of mismatched 3D rotation `aria-label`s; regression tests cover both. These changes are not deployed. |
| Meaningful AI integration | `src/app/api/chat/route.ts`, `src/lib/ai/config.ts`, `src/lib/ai/tools/search-portfolio-projects.ts` | Gemini and the AI SDK are called server-side; the tool searches two curated static project records. Prompt explicitly prohibits invented project facts and claims of internet access. |
| Structured output and safe errors | `src/app/api/chat/route.ts`, `src/app/api/chat/route.test.ts`, `src/components/chat/ChatInterface.tsx`, `src/components/chat/ChatErrorBanner.tsx` | Tool arguments and JSON/text/role/size/message-count limits are validated; tool results are structured, while assistant replies are streamed free text. Provider stream errors receive a generic message. The route has a 30-second platform duration cap; a live provider timeout response is not verified. No shared or distributed rate limiter exists. |
| Unit/component/integration/E2E tests | `src/app/api/chat/route.test.ts`, `src/components/**/__tests__/`, `src/app/work/page.test.tsx`, `e2e/chat-primary-flow.spec.ts`, `e2e/experience.spec.ts`, `vitest.config.ts`, `playwright.config.ts` | Vitest API/component tests and Playwright browser flows exist. The chat Playwright flow mocks `/api/chat`; no live provider integration test is claimed. Coverage percentage is pending because no Vitest coverage provider is installed. |
| Production configuration and deployment | `.env.example`, `package.json`, `package-lock.json`, `next.config.mjs`, `.github/workflows/ci.yml`, `docs/DEPLOYMENT_CHECKLIST.md` | Required variable names and CI workflow are in source. CI run 34 on the prior `main` commit succeeded. Vercel dashboard settings and production deployment commit were not verified. |
| README and architecture | `README.md`, `src/app/`, `src/components/`, `src/lib/ai/` | README explains the app, stack, architecture, tool grounding, setup, and limits; production audit results are recorded there. |
| Monitoring and rollback | `src/app/layout.tsx`, `src/app/api/chat/route.ts`, `docs/DEPLOYMENT_CHECKLIST.md` | Vercel Analytics is included in source; enabled status is unverified. No error-monitoring/alerting integration was verified. Rollback steps are documented but not exercised. |
| Reflection and submission evidence | `docs/SHIP-IT-CAPSTONE.md`, `docs/DEPLOYMENT_CHECKLIST.md` | Reflection retained above. Official course evaluation and V2 evaluator evidence are not present and are not claimed. |

## Testing evidence

Commands and results from this worktree:

- Local runtime: Node.js 26.13.1. The repository's GitHub Actions baseline is
  Node.js 22.22.2; the successful CI run below used that baseline but predates
  the current uncommitted changes.
- `npx tsc --noEmit`: passed.
- `npm run lint`: passed with no ESLint warnings or errors.
- `npm run build`: passed; 16 static routes generated. The slow local build
  retried four pages that exceeded 60 seconds on their first generation attempt.
- `npm run test:run -- --maxWorkers=1 --no-file-parallelism`: 11 files and 52
  tests passed.
- `npm run test:e2e -- --workers=1`: 5 Chromium tests passed. The primary flow
  opens Home, follows “Explore my work” to Work, opens Chat, and sends a
  question against a mocked `/api/chat` response.
- GitHub Actions run 34 on `main` for commit `a1ba157` completed successfully
  on 2026-12-02, including TypeScript, lint, Vitest, production build, and
  Chromium Playwright. This run predates the current uncommitted changes.
- A default-parallel Vitest attempt timed out starting four workers after 28
  tests passed; the serial rerun above passed all tests. The final lint and
  build were rerun serially after one concurrent build attempt logged a
  transient ESLint plugin `EIO` read error.
- Coverage: no `@vitest/coverage-v8` or `@vitest/coverage-istanbul` package is
  installed; no percentage can be reported.

At a 320px viewport, Home, Work, Chat, and Experience had no horizontal
overflow in a local browser check. With `prefers-reduced-motion: reduce`, the
homepage shader canvas computed to `display: none`. The existing modal tests
cover its accessible dialog name, close button, and Escape handling; browser
cross-device focus behavior remains pending.

The Playwright chat test intercepts the API route, so it only verifies UI
behavior with a mocked response. It does not verify a Google Gemini API key,
network request, or provider response.

## Performance and accessibility audit evidence

Lighthouse CLI audits were run against the production homepage on 2026-12-02.
Scores are actual category scores (0–100):

| Device profile | Performance | Accessibility | Best Practices | SEO |
| --- | ---: | ---: | ---: | ---: |
| Mobile | 73 | 100 | 100 | 100 |
| Desktop | 95 | 100 | 100 | 100 |

axe-core 4.14.0 was run on the production Home, Work, Chat, and Experience
pages and again on the final built local app using WCAG 2 A/AA, WCAG 2.1 A/AA,
and best-practice tags:

| Page | Production violations before fixes | Final local violations |
| --- | --- | --- |
| Home | 0 | 0 |
| Work | 1 moderate `landmark-unique` violation (duplicate case-study names) | 0 |
| Chat | 0 | 0 |
| Experience | 1 serious `label-content-name-mismatch` violation (two rotation controls) | 0 |

Color contrast was marked incomplete on Home and Experience in both runs;
`aria-prohibited-attr` was also incomplete on Experience. These automated
results are not evidence that every color combination passed manual contrast
review. A Lighthouse Accessibility score of 100 is not a WCAG conformance
claim.

**Audit-driven improvements:** each Work case-study section now has a distinct
accessible name while retaining its visible heading. A focused regression test
checks the two landmark names. A subsequent axe-core 4.14.0 scan of the built
local pages also found `label-content-name-mismatch` on the two 3D rotation
buttons because their accessible labels did not match their visible text.
Their redundant `aria-label`s have been removed, and the keyboard test now
checks that the visible text remains the accessible name. The final built local
app reported zero axe violations on all four scanned pages; production still
shows both findings until these changes are deployed and re-scanned.

The 3D route provided its static preview in the production browser used for
this audit, with accessible controls still available. This is evidence of the
fallback in that session, not a full WebGL-unsupported-device test.

## Deployment status and known limitations

- The existing HTTPS production URL and `/health` page were reachable; the
  latter returned HTTP 200 and reported a successful fetch from httpbin.org.
- `/health` is a server-rendered HTML page with an external upstream request,
  not a dedicated machine-readable readiness endpoint or Gemini health check.
- Vercel project settings, environment-variable values/scopes, latest
  deployment status/commit, and rollback behavior were not accessible from
  this workspace.
- Deployment checklist: [docs/DEPLOYMENT_CHECKLIST.md](DEPLOYMENT_CHECKLIST.md)
  is created; live Vercel settings verification and release sign-off remain
  pending.
- No shared rate-limiting mechanism, live Gemini integration test, installed
  coverage provider, verified error-monitoring service, or completed
  cross-browser/device accessibility audit is evidenced.
- No official capstone evaluation scores or V2 evaluator run are available.

## One-page reflection

The hardest part of the capstone was integrating AI without making the model
the whole product. A useful assistant also needs curated facts, a server-only
credential boundary, input and output limits, understandable failures, and a
UI that supports both empty and retry states. The project taught me that
grounding is a product and data-design decision as much as a prompt-writing
decision: the assistant can only be as trustworthy as its source material and
the boundaries around it.

If I started again, I would define accessibility and testing acceptance
criteria alongside each feature instead of treating those checks as final
polish. I would also create a small, explicit AI evaluation set before tuning
the prompt, so claims about assistant quality could be based on recorded
examples rather than impressions.

I was surprised by how much production readiness exists outside the
successful path: the missing provider key, provider stream failure, constrained
devices, reduced motion, and incomplete external audits all change what a
visitor experiences. My concrete accessibility improvement in this
finalization was prompted by an actual axe finding: uniquely naming Work's
case-study landmarks and adding a regression test. It remains a local fix
until deployed and re-scanned.