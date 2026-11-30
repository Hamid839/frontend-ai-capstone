# Plant Your Flag — Domain + Badge

**Audit date:** 2026-12-01
**Branch:** `main`
**Hosting provider:** Vercel
**Current production URL:** https://hamid-shoukat.vercel.app

## Hosting and domain status

- The deployed portfolio is hosted on Vercel.
- The current production domain is `https://hamid-shoukat.vercel.app`.
- A purchased custom domain has not been supplied.
- Custom-domain DNS and domain configuration remain PENDING.
- Do not replace the current Vercel URL until the real custom domain is provided.

## Analytics

`@vercel/analytics` is declared in `package.json` and `package-lock.json` as `^2.0.1`.

The component is integrated in [src/app/layout.tsx](/E:/frontend-ai-capstone/src/app/layout.tsx):

- Imported from `@vercel/analytics/next`
- Rendered once inside the existing root `<body>`
- No duplicate Analytics component is present

### Enable Analytics in Vercel

1. Open the portfolio project in the Vercel dashboard.
2. Open the Analytics section.
3. Enable Web Analytics for the project.
4. Confirm the production deployment includes the `<Analytics />` component.
5. Open the production site and allow at least one real page view.

### Verify analytics after deployment

1. Deploy or redeploy the portfolio through Vercel.
2. Visit several public routes on the deployed site.
3. Wait for Vercel's normal analytics collection interval.
4. Check the project's Analytics dashboard for traffic data.
5. Record only dashboard evidence from the real deployment.

Analytics receiving or reporting data is PENDING until a deployed site and dashboard verification are available.

## SEO metadata status

The existing root metadata keeps:

- `metadataBase`: `https://hamid-shoukat.vercel.app`
- Canonical URL: `/`
- Open Graph title and description
- Open Graph URL
- Twitter/X summary card metadata
- Index/follow robots settings
- Existing favicon at `/favicon.svg`

Page-specific titles remain in their App Router route files.
The production domain must remain unchanged until a real custom domain is supplied.

## Favicon status

- Favicon file: [public/favicon.svg](/E:/frontend-ai-capstone/public/favicon.svg)
- Favicon metadata: `/favicon.svg`
- Status: Implemented in code; production rendering verification remains PENDING.

## Robots and sitemap status

- [src/app/robots.ts](/E:/frontend-ai-capstone/src/app/robots.ts) currently references:
  - `https://hamid-shoukat.vercel.app/sitemap.xml`
- [src/app/sitemap.ts](/E:/frontend-ai-capstone/src/app/sitemap.ts) currently contains public route URLs under:
  - `https://hamid-shoukat.vercel.app`
- API routes are disallowed from robots.
- Status: Implemented for the current domain; custom-domain verification remains PENDING.

## Social preview status

No real social preview image exists in `public/`.

- Required asset format: PENDING
- Recommended dimensions: `1200 × 630`
- Recommended path: `public/og-image.jpg` or `public/og-image.png`
- Open Graph/Twitter image reference: PENDING

Do not reference an invented or nonexistent social image.

## FlyRank badge status

- Official badge embed code or asset: PENDING
- Actual credential verification URL: PENDING
- Footer badge implementation: PENDING
- No fake badge or placeholder credential link has been added.

The badge must use only the supplied official asset or embed code and must link to the user's actual credential URL.

## HTTPS and deployment verification

- HTTPS availability: PENDING until manual production verification
- Vercel production deployment: PENDING
- Custom domain HTTPS: PENDING
- Analytics dashboard reception: PENDING
- Search engine indexing: PENDING

## Evidence screenshots still required

- Vercel Analytics enabled in the project dashboard
- Vercel Analytics receiving visits after a real production deployment
- Production homepage with HTTPS visible
- Favicon displayed in the browser tab
- Robots output from `https://hamid-shoukat.vercel.app/robots.txt`
- Sitemap output from `https://hamid-shoukat.vercel.app/sitemap.xml`
- Open Graph preview using a real supplied social image
- FlyRank badge and credential verification page, once supplied
