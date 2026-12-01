# FL-09 — 3–5 Minute Live Demo Script

**Status:** Script only. This demo has not been recorded.

## Before starting (30 seconds)

1. Open https://hamid-shoukat.vercel.app/ in a clean browser window.
2. Verify the live site is reachable. If it is unavailable, use the local
   `npm run dev` command as a fallback and state that it is a local fallback.
3. Keep the `/work`, `/experience`, and `/chat` routes open as needed.

## 1. Homepage (30 seconds)

- Introduce the portfolio as a frontend engineering project for recruiters,
  hiring managers, and developers.
- Show the homepage design and responsive navigation.
- Explain that the signature visual combines a shader-style hero with a
  CSS/WebGL fallback rather than presenting the homepage as a purely static
  mockup.

## 2. Project case studies (45 seconds)

- Open `/work`.
- Highlight MedNoviAI as a patient-side contribution inside a wider project.
- Highlight FocusBoard as a local-first React/TypeScript task planner.
- Make clear that the case studies do not claim ownership of the entire
  MedNoviAI system or invented employer outcomes.

## 3. 3D Developer Workspace (45 seconds)

- Open `/experience`.
- Change the accent and switch solid/wireframe display mode if controls are
  usable.
- Reset the camera once, or describe the reset control.
- Mention that the scene uses procedural geometry and that it has loading,
  low-power, and unsupported-WebGL fallback behavior.

## 4. Real portfolio chat (45 seconds)

- Open `/chat`.
- Ask a portfolio-grounded question such as: "What did Hamid build in
  FocusBoard?"
- Wait for the streamed response and, if the live provider is configured,
  show that relevant project information appears.
- Explain that `/api/chat` validates requests and that the
  `searchPortfolioProjects` tool searches only static, curated project records.
- Do not claim a live provider result if the route shows a configuration,
  network, or service error. Point out the visible error honestly.

## 5. One design decision (25 seconds)

Choose the bounded project-search tool. Explain that it returns only verified
project records and cannot browse the internet or arbitrary databases. This
keeps chat answers grounded while making the boundary of the feature explicit.

## 6. One genuine limitation (25 seconds)

Choose the provider/rate-limit limitation. Input/output limits exist, but
there is no distributed or per-IP quota service, and live chat availability
depends on Google/Gemini configuration and service status. Alternatively,
show the absence of real screenshots and explain that visual evidence is
still pending.

## Closing (15 seconds)

- Summarize the homepage, case studies, 3D feature, and grounded chat.
- Direct the viewer to the live site and repository.
- State that remaining evaluation, screenshot, hours-log, and demo evidence
  is pending where applicable.
