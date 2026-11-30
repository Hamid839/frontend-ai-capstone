# FE-10 Accessibility and Performance Audit

**Audit date:** 2026-12-01

**Branch:** `feat/fe-aa2-3d-experience`

**Deployed preview URL:** Pending - no deployment or public audit was performed for this implementation.

## Scope

Public routes inspected:

- `/`
- `/work`
- `/about`
- `/contact`
- `/notes`
- `/chat`
- `/playground`
- `/playground/buttons`
- `/experience`
- `/health`

Supporting files inspected include the shared layout, Header, Footer, chat components and API route, 3D implementation, tests and CI configuration.

## Browser and emulation details

The repository and code were inspected locally. Automated Lighthouse and WAVE browser results were not supplied and were not invented.

Pending manual evidence:

- Lighthouse mobile browser and emulation details
- Lighthouse desktop browser and emulation details
- WAVE browser/extension version
- Physical or emulated device details
- Deployed URL and deployment timestamp

## Baseline Lighthouse scores

Pending. No baseline Lighthouse JSON, screenshots or reports were supplied.

## Baseline WAVE findings

Pending. No baseline WAVE report or screenshots were supplied.

## Confirmed code findings and changes

### AI chat

The chat message list no longer contains the primary streaming live region. A stable separate `role="status"` region now announces:

- Assistant is responding.
- Assistant response complete.
- Assistant response failed.

Streaming tokens are not individually announced. The pending skeleton remains a separate status for first-token loading.

The Stop control is renamed “Stop generating” and remains keyboard reachable while generation is active. Existing stop functionality is preserved.

Unit tests cover start/completion announcements, Stop accessibility and keyboard activation.

### 3D experience

- The WebGL canvas has an accessible text label.
- HTML controls outside the canvas provide keyboard alternatives for left/right scene rotation.
- The static fallback now separates image semantics from status semantics.
- The fallback has a meaningful `role="img"` preview and a separate `role="status"` message.
- IntersectionObserver absence now loads immediately after WebGL and low-power checks, rather than leaving the loading state stuck.
- Existing dynamic loading, fixed fallback height, reduced-motion support and low-power/data-saving checks are preserved.

### Contrast

Actual contrast calculations were used to identify `text-slate-500` combinations below the 4.5:1 threshold for normal text on the dark surfaces used by the portfolio.

Changed uses include:

- Contact section labels
- Chat footer text
- Health status definition labels
- Playground buttons hint text
- Chat placeholder text

`text-slate-400` is used instead where normal text could be read on slate 900/950 surfaces.

### Internal navigation

The `/experience` project link on `/work` now uses normal same-tab navigation. External repository and social links retain `target="_blank"` and `rel="noopener noreferrer"`, with new-tab screen-reader wording where appropriate.

## Remaining potential issues

- Lighthouse mobile and desktop scores remain unmeasured.
- WAVE findings remain unmeasured.
- Actual Core Web Vitals remain unavailable.
- Keyboard-only testing on the deployed site remains pending.
- Canvas pointer controls have a keyboard alternative, but real screen-reader users should verify whether the live scene description is sufficiently meaningful.
- Real-device touch, WebGL, low-power and Save-Data behavior remain pending.

## Automated validation

- `npx tsc --noEmit`: Passed.
- `npm run test:run`: Passed — 7 test files and 26 tests.
- `npm run lint`: Passed with no ESLint warnings or errors.
- `npm run build`: Passed.
- `npm run test:e2e`: Passed — 4 Chromium tests.

## After Lighthouse and WAVE scores

Pending. Do not record or interpret any score until the deployed-site JSON and report screenshots are available.

## After WAVE findings

Pending. Record exact WAVE errors and alerts only after running WAVE on the deployed preview.

## Keyboard re-test

Automated component tests cover keyboard activation for chat Stop and 3D rotation controls.

Pending deployed-site manual tests:

- Tab through the Header, main content and Footer.
- Submit and stop a chat request using only the keyboard.
- Verify stable screen-reader announcements at response start and completion.
- Complete the modal, tabs and disclosure keyboard flows.
- Tab through experience accent, rotation, wireframe and reset controls.
- Verify visible focus in mobile and desktop layouts.

## Evidence folder

Place real reports and screenshots in `docs/fe-10-evidence/`:

- Lighthouse mobile before/after JSON and screenshots
- Lighthouse desktop before/after JSON and screenshots
- WAVE reports and screenshots
- Keyboard test notes
- Core Web Vitals screenshots or field measurements

No Lighthouse, WAVE or Core Web Vital evidence has been invented.
