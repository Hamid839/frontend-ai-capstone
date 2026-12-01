# FL-10 — Project Retrospective

I approached this portfolio as a working frontend engineering project rather
than as a static set of profile pages. The repository shows an evolution across
several distinct deliverables: a Next.js App Router portfolio, case studies,
accessible interface examples, a 3D experience, a custom homepage shader,
automated testing, and a portfolio-specific AI chat. Looking across the
history, one useful pattern was that the project became more trustworthy as
it became more explicit about scope. MedNoviAI is described as a
patient-side contribution, while FocusBoard is presented as the project I
actually built with local storage. Those distinctions required project facts
to remain visible instead of allowing broad portfolio language to blur who
did what.

The strongest technical change was the AI integration. I did not want `/chat`
to be a decorative chat box with a provider call that could say anything.
The route now validates request size, message count, individual message length,
total conversation length, and output tokens. It streams Gemini responses
through the AI SDK and exposes a bounded `searchPortfolioProjects` tool.
That tool searches only a static pair of project records and is not general
web search. It has a small query schema and limits the number of returned
records. This is the kind of boundary I would want in a real product:
the interface can be helpful, but it cannot silently acquire arbitrary data.

The 3D feature taught me another practical lesson: an impressive route needs
useful fallbacks. The `/experience` page lazily loads the React Three Fiber
scene, has controls for accent, display mode, and camera reset, and includes
a non-WebGL fallback. That work is more than a visual flourish because it
allows the page to remain understandable when rendering is unavailable.
Likewise, the homepage shader has a CSS fallback and reduced-motion behavior.
Those decisions reduce the risk that the portfolio's visual identity becomes
its accessibility or performance liability.

Testing was another area where the project needed more discipline. The
repository now has Vitest and React Testing Library coverage for chat and
playground behavior, plus Playwright specs for chat and the 3D route. GitHub
Actions runs type checking, lint, tests, the production build, and browser
tests. The test suite is useful for repeatable checks, but it does not prove
everything. The chat Playwright test mocks `/api/chat`, and that is the honest
boundary of the evidence. It verifies the interface and request path, not a
live Gemini account.

My most important process improvement was AI-assisted development with
verification. AI assistants helped with code exploration, implementation
ideas, debugging, tests, and documentation, but I treated their output as
proposals. Repository facts and API behavior had to be checked, and changes
had to pass type, test, lint, build, or browser validation where available.
This also helped prevent fabricated details from becoming official project
copy. When a screenshot, score, or user study did not exist, the repository
and documentation kept it marked as pending instead of inventing it.

Not every result was complete. I would mark the exact prior course
evaluation and improvement-cycle evidence as uncertain until Hamid supplies
the official report or rubric: [Hamid, please verify the source and date of
your V2 evaluation evidence.] There are no stored baseline or after-audit
Lighthouse reports, so performance claims remain pending. Browser and
accessibility checks are also not equivalent to an automated suite. The
repository records Chromium/browser setup, but broader cross-browser and
real-device validation remains manual work.

The course deliverable history shows that the work was organized into weekly
tasks, but I would not claim exact dates or personal intentions for weeks
whose records do not preserve them. Hamid should verify any Week 1 objective
or major milestone from the original portal or meeting record before it is
used as a factual retrospective detail.

If I continued the project, I would first obtain real evidence: genuine
screenshots, Lighthouse and WAVE reports, a real-device accessibility pass,
and a live-provider chat test. I would also add distributed rate limiting if
the chat became public at scale. The current request caps are valuable, but
they do not guarantee a per-IP quota or protect a deployment from repeated
traffic. Finally, I would keep the static project tool until there is a
verified, governed source for broader project data.

The final quality standard is not "did an assistant generate the code." It is
"can the project explain what is real, what has been tested, and what remains
unknown." For a portfolio, that is especially important because recruiters
may interpret a polished interface as proof of claims that the repository
does not actually support. This project is moving in the right direction
because the strongest features and the clearest limitations are both visible.
