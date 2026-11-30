# FE-AA2 - 3D Developer Workspace

## Implementation overview

The `/experience` route contains an original procedural 3D developer workspace.
The scene is built from simple Three.js geometry: a circular platform, desk,
monitor frame and screen, keyboard keys, cup, and floating icosahedron,
torus, octahedron and sphere elements. No remote model or texture is used.

The interface follows the portfolio's dark slate and indigo visual language
while using accessible HTML controls outside the WebGL canvas.

## Component and file structure

- `src/app/experience/page.tsx` - route metadata, heading, explanation and
  portfolio return link.
- `src/components/experience/ExperienceLoader.tsx` - dynamic import,
  IntersectionObserver, WebGL detection, low-power detection and error boundary.
- `src/components/experience/DeveloperWorkspace.tsx` - R3F Canvas and procedural
  3D scene.
- `src/components/experience/ExperienceControls.tsx` - accent, solid/wireframe
  and reset controls.
- `src/components/experience/ExperienceFallback.tsx` - static loading,
  low-power and WebGL fallback preview.
- `src/app/work/page.tsx` - portfolio card linking to `/experience`.
- `README.md` - user-facing feature and loading summary.

## Interaction details

- Pointer drag and touch swipe rotate the camera using a small spherical-camera
  implementation.
- The accent buttons change the workspace accent in the 3D scene.
- The display-mode button changes the `wireframe` material property on the
  procedural meshes.
- Reset view restores the camera's initial spherical position.
- Controls are native HTML buttons with labels and `aria-pressed` state where
  relevant.

## Responsive and accessibility decisions

- The scene container has fixed responsive heights to prevent layout shift:
  420px on small screens and 500px at the `sm` breakpoint.
- Controls wrap naturally and use at least 44px heights.
- Pointer interaction uses `touch-action: none` only on the canvas.
- The static fallback is meaningful and identifies loading, low-power or
  WebGL-unavailable states.
- WebGL, low-power and save-data checks keep the canvas out of contexts where
  rendering is likely to be unsuccessful or undesirable.
- Reduced-motion users receive demand-based R3F rendering and no floating-object
  rotation.
- Native semantics and visible global focus indicators provide keyboard access.

## Performance decisions

The workspace is dynamically imported with `ssr: false`. It is also behind an
IntersectionObserver and is not created until the experience container is near
the viewport. When the container leaves the viewport, React unmounts the Canvas
and the dynamic scene.

The scene uses no external models, textures or post-processing. Device pixel
ratio is limited to 1.5. The scene uses a single 1024px shadow map and a small
set of primitive geometries. Floating animation is disabled for reduced-motion
users, and rendering uses demand mode when applicable.

## Performance measurement procedure

Use the production build and a Chromium browser to verify the behavior:

1. Open `/experience` in desktop Chromium.
2. Record the Network panel's JavaScript chunks before and after viewport entry.
3. Confirm that the R3F/Three.js chunk is not requested on `/` before visiting
   `/experience`.
4. Check that the static fallback appears at initial route entry, before WebGL
   initialization completes.
5. Test 320, 375, 390, 768, 1024 and 1440px viewports for overflow and control
   wrapping.
6. Enable Chromium Save-Data or emulate a low-memory/low-core context to verify
   the fallback.
7. Disable WebGL or use a browser context without WebGL support to verify the
   unavailable fallback.
8. Use the browser Performance panel only for comparative observations; do not
   report it as a benchmark until repeated, reproducible measurements exist.

## Actual measured results

No bundle-size, Lighthouse, frame-rate or memory measurements have been
invented or recorded.

Automated validation performed:

- `npx tsc --noEmit`: passed.
- `npm run test:run`: passed, with 6 test files and 23 tests.
- `npm run lint`: passed with no ESLint warnings or errors.
- `npm run build`: passed; `/experience` compiled and was emitted as a static
  route.
- `npm run test:e2e`: passed in Chromium; the suite covered the existing chat
  flow and the new experience route, controls and 320px overflow check.

The build output reported that `/experience` is 3.29 kB for route code and
110 kB for first-load JavaScript at the route shell level. It did not report a
separate lazy 3D chunk size, so no claim is made here about the WebGL chunk's
exact bundle size.

## Limitations and future improvements

- WebGL support and data-saving detection are browser-capability heuristics,
  not a substitute for real-device testing.
- Camera controls are custom pointer controls rather than a full orbit controller.
- The monitor interface is procedural geometry, not a real embedded application.
- The scene currently avoids external models and textures for speed and
  maintainability.
- More time could be spent on measured device matrices, WebGL telemetry,
  automated visual checks and a true offscreen pause or visibility hook in
  addition to unmounting the scene.
