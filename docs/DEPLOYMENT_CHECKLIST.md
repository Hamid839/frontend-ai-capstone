# Production Deployment Checklist

**Application:** Hamid Shoukat frontend portfolio  
**Production URL:** https://hamid-shoukat.vercel.app/  
**Repository:** https://github.com/Hamid839/frontend-ai-capstone

Use this checklist for a release. A checked item means it was verified for
that release; do not infer Vercel dashboard state from local files.

## Pre-deployment

- [ ] Review the proposed commit and confirm the working tree is understood.
- [ ] Confirm GitHub Actions for the target commit pass TypeScript, lint,
  Vitest, production build, and Playwright.
- [ ] Run the local commands recorded in the release evidence:
  `npx tsc --noEmit`, `npm run lint`, `npm run test:run`,
  `npm run build`, and `npm run test:e2e`.
- [ ] Review accessible names, keyboard/focus behavior, responsive layouts,
  reduced-motion behavior, and WebGL fallbacks on the changed pages.
- [ ] Record real Lighthouse and axe/WAVE findings below; do not substitute
  prior audit data for a new release audit.

## Environment variables

Verify names and environment scope in the Vercel project settings without
copying secret values into this repository or release notes.

| Variable | Purpose | Production verification |
| --- | --- | --- |
| `GOOGLE_GENERATIVE_AI_API_KEY` | Server-side Gemini key; required for chat | Pending dashboard verification |
| `GOOGLE_MODEL` | Optional server-side model override; defaults to `gemini-3.8-flash` | Optional; pending dashboard verification |
| `NEXT_PUBLIC_BOOKING_URL` | Optional public HTTP(S) booking link | Optional; pending dashboard verification |

Never configure the Gemini key with a `NEXT_PUBLIC_` prefix. Redeploy after
changing Vercel environment variables. `.env.example` contains placeholders;
the real `.env.local` is ignored by Git.

## Release checks and evidence

| Check | Current evidence/status |
| --- | --- |
| Worktree checks | 2026-12-02: `npx tsc --noEmit` passed; `npm run lint` passed; serial Vitest passed 11 files / 52 tests; `npm run build` passed with 16 static routes; serial Playwright passed 5/5. These are uncommitted-worktree results; see `SHIP-IT-CAPSTONE.md`. |
| Latest existing CI run | Run 34 on `main` / `a1ba157` succeeded on 2026-12-02; it predates the current uncommitted changes |
| Coverage | No Vitest coverage provider is installed; percentage pending |
| Lighthouse mobile | 2026-12-02 production homepage: Performance 73, Accessibility 100, Best Practices 100, SEO 100 |
| Lighthouse desktop | 2026-12-02 production homepage: Performance 95, Accessibility 100, Best Practices 100, SEO 100 |
| axe-core | Production 4.14.0 scan found Work and Experience violations; final local build has zero on all four pages. Details are in `SHIP-IT-CAPSTONE.md`; re-scan after deployment. |
| Production HTTPS | Production homepage opened at `https://hamid-shoukat.vercel.app/`; `/health` returned HTTP 200 in the browser |
| Vercel build/deployment identity | Pending dashboard verification |
| Provider-backed Gemini smoke test | Pending; automated Playwright chat intercepts `/api/chat` and does not call Gemini |

The `/health` route is currently a server-rendered HTML page that fetches
`https://httpbin.org/get`; it is not a dedicated machine-readable readiness
endpoint and depends on that external service. Its observed HTTP 200 does not
verify Gemini configuration or Vercel deployment health.

## Production smoke test

- [ ] Confirm the canonical production URL uses HTTPS and opens.
- [ ] Visit `/work`, `/chat`, and `/experience`; check for rendering errors.
- [ ] Submit a portfolio question in `/chat` only when an approved production
  Gemini key is configured; do not record the key or private provider output.
- [ ] Confirm `/health` renders its current status and interpret it as the
  external-fetch page described above, not as provider readiness.
- [ ] Check the Vercel deployment status, commit, and runtime logs in the
  dashboard. The dashboard was not available for verification in this audit.

## Monitoring

`@vercel/analytics/next` is included in the root layout for site analytics.
This confirms analytics integration in source, not that it is enabled or
collecting data in the Vercel project. No error-monitoring or alerting service
was verified. The chat route logs failure stage and error name to server
console; check the Vercel runtime logs when investigating failures.

## Rollback plan

If a production release causes a regression:

1. In the Vercel project dashboard, open **Deployments** and identify the
   last known-good production deployment.
2. Use the dashboard's available redeploy/promote action for that deployment,
   then verify the production URL and critical routes.
3. Revert the responsible Git commit in a reviewed change, let the existing CI
   workflow run, and release the fix through the repository's configured
   deployment workflow.
4. Record the incident, deployment/commit identifiers, and smoke-test result.

This rollback procedure is documented but was not executed in this session.
Vercel dashboard access, Git integration settings, and deployment promotion
behavior remain to be confirmed by the project owner.

## Sign-off

- Release commit: ____________________
- Vercel deployment: ____________________
- Owner/reviewer: ____________________
- Date: ____________________
- Lighthouse/axe evidence reviewed: ____________________
- Production smoke test completed: ____________________
- Rollback owner and procedure confirmed: ____________________
