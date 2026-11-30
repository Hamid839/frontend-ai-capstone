# FE-AA3 — Signature shader hero

## What it does

The homepage hero places Hamid Shoukat's name, Frontend Developer identity,
introduction, and work/contact links over a navy aurora. The shader adds
slow-moving blue, violet, and teal light with fine procedural grain. The
portfolio content remains regular HTML; the canvas is only decorative.

## Where the shader lives

The custom WebGL implementation and its GLSL source are in
`src/components/home/SignatureShader.tsx`. The fragment shader is the
`fragmentShaderSource` string near the top of that file. Its static CSS
counterpart is in `src/app/globals.css`.

## How the shader works

- **UV coordinates:** `gl_FragCoord.xy` gives the current pixel. Dividing by
  `u_resolution` maps it to a normalized coordinate from 0 to 1. Centering it
  around 0 and correcting the horizontal axis for the canvas aspect ratio keeps
  the light shapes from stretching on wide or narrow screens.
- **`u_time`:** elapsed seconds drive the sine waves. The animation clock
  accumulates only while the page is visible, so returning to the tab resumes
  smoothly.
- **`u_resolution`:** the canvas's backing-pixel width and height are updated
  after resize. This controls UV normalization and aspect correction.
- **`u_mouse`:** normalized pointer coordinates gently offset the field's
  center. The pointer returns to center when outside the hero.
- **Color and movement:** several phase-shifted sine waves form broad ribbons.
  `smoothstep` softens their edges, and each mask contributes a restrained
  amount of blue, violet, or teal over the deep navy base.
- **Grain:** a small hash of pixel coordinates creates low-contrast
  per-pixel variation without loading an external texture.

## Lifecycle and performance

The renderer uses a WebGL 1 fullscreen triangle and updates the three uniforms
in a `requestAnimationFrame` loop. A `ResizeObserver` and window resize event
keep the drawing buffer in sync, with device pixel ratio capped at 1.5. The
animation pauses while the document is hidden. Event listeners, the observer,
animation frame, buffer, and program are released when the component unmounts
or the motion preference changes.

If WebGL is missing or shader setup fails, the hero keeps its CSS gradient. A
shader setup error is also reported in the browser console. Users who prefer
reduced motion get the static gradient and no rendering loop; changing that
preference while the page is open starts or stops the renderer accordingly.

**Reduced-motion and WebGL fallback: a static navy, blue, violet, and teal CSS gradient is shown without a continuous animation loop.**

## Mentor walkthrough

“I draw one fullscreen triangle and use the fragment shader to color each
pixel. I normalize each pixel into UV coordinates, then layer a few
time-driven sine waves to make soft moving ribbons. Three uniforms give the
shader elapsed time, the canvas resolution, and a subtle pointer offset. I
blend those light masks over navy and add a very small procedural grain. On
reduced-motion settings or when WebGL cannot initialize, the same palette is
provided by a static CSS gradient instead.”

## Limitations

The effect is an abstract procedural aurora, not a physical simulation. Shader
appearance and WebGL availability vary between devices and browsers; manual
visual checks are still needed on representative desktop and mobile browsers.
