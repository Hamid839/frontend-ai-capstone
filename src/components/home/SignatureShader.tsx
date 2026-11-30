"use client";

import { useEffect, useRef, useState } from "react";

const vertexShaderSource = `
attribute vec2 a_position;

void main() {
  gl_Position = vec4(a_position, 0.0, 1.0);
}
`;

const fragmentShaderSource = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif

uniform float u_time;
uniform vec2 u_resolution;
uniform vec2 u_mouse;

float wave(float x, float y, float speed, float phase) {
  return sin(x * 2.8 + sin(y * 3.2 + u_time * speed) * 0.7 + phase);
}

void main() {
  // Convert pixel coordinates to a centered UV space and correct for aspect ratio.
  vec2 uv = gl_FragCoord.xy / u_resolution;
  vec2 point = uv - 0.5;
  point.x *= u_resolution.x / u_resolution.y;

  // A small pointer pull gently shifts the center of the color fields.
  vec2 mouse = u_mouse - 0.5;
  mouse.x *= u_resolution.x / u_resolution.y;
  point -= mouse * 0.12;

  // Layer offset sine waves into broad ribbons that drift over time.
  float blueWave = wave(point.x, point.y, 0.16, 0.8);
  float violetWave = wave(point.x + 0.32, point.y - 0.18, 0.12, 2.4);
  float tealWave = wave(point.x - 0.28, point.y + 0.12, 0.10, 4.1);
  float blueLight = smoothstep(0.12, 0.9, blueWave - point.y * 1.15);
  float violetLight = smoothstep(0.2, 0.95, violetWave - point.y * 1.3);
  float tealLight = smoothstep(0.28, 1.0, tealWave - point.y * 1.45);

  // Blend a deep navy base with restrained blue, violet, and teal light.
  vec3 color = vec3(0.008, 0.018, 0.055);
  color += vec3(0.035, 0.18, 0.62) * blueLight * 0.62;
  color += vec3(0.28, 0.055, 0.55) * violetLight * 0.46;
  color += vec3(0.015, 0.38, 0.36) * tealLight * 0.38;

  // Add fine, low-contrast grain so the smooth gradients feel less flat.
  float grain = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
  color += (grain - 0.5) * 0.018;

  gl_FragColor = vec4(color, 1.0);
}
`;

function compileShader(
  gl: WebGLRenderingContext,
  type: number,
  source: string,
): WebGLShader {
  const shader = gl.createShader(type);
  if (!shader) throw new Error("Could not allocate a WebGL shader.");

  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    const message = gl.getShaderInfoLog(shader) || "Unknown shader compilation error.";
    gl.deleteShader(shader);
    throw new Error(message);
  }
  return shader;
}

export function SignatureShader() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (!preference) return;

    const updatePreference = (event: MediaQueryListEvent) => {
      setReducedMotion(event.matches);
    };
    setReducedMotion(preference.matches);
    preference.addEventListener("change", updatePreference);
    return () => preference.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || reducedMotion) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;

    let gl: WebGLRenderingContext | null = null;
    let program: WebGLProgram | null = null;
    let buffer: WebGLBuffer | null = null;
    let resizeObserver: ResizeObserver | null = null;
    let frameId: number | null = null;
    let contextAvailable = true;
    let elapsedBeforePause = 0;
    let frameStart = 0;
    let mouseX = 0.5;
    let mouseY = 0.5;

    const dispose = () => {
      if (frameId !== null) cancelAnimationFrame(frameId);
      resizeObserver?.disconnect();
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("pointermove", updateMouse);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      canvas.removeEventListener("webglcontextlost", handleContextLost);
      if (gl && buffer) gl.deleteBuffer(buffer);
      if (gl && program) gl.deleteProgram(program);
      canvas.removeAttribute("data-ready");
    };

    const resizeCanvas = () => {
      const bounds = canvas.getBoundingClientRect();
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
      const width = Math.max(1, Math.round(bounds.width * pixelRatio));
      const height = Math.max(1, Math.round(bounds.height * pixelRatio));
      if (canvas.width === width && canvas.height === height) return;

      canvas.width = width;
      canvas.height = height;
      gl?.viewport(0, 0, width, height);
    };

    const updateMouse = (event: PointerEvent) => {
      const bounds = canvas.getBoundingClientRect();
      if (
        event.clientX < bounds.left ||
        event.clientX > bounds.right ||
        event.clientY < bounds.top ||
        event.clientY > bounds.bottom
      ) {
        mouseX = 0.5;
        mouseY = 0.5;
        return;
      }

      mouseX = (event.clientX - bounds.left) / Math.max(1, bounds.width);
      mouseY = 1 - (event.clientY - bounds.top) / Math.max(1, bounds.height);
    };

    const handleContextLost = (event: Event) => {
      event.preventDefault();
      contextAvailable = false;
      if (frameId !== null) cancelAnimationFrame(frameId);
      frameId = null;
      canvas.removeAttribute("data-ready");
    };

    const drawFrame = (now: number) => {
      if (!gl || !program || document.visibilityState === "hidden") {
        frameId = null;
        return;
      }

      gl.useProgram(program);
      gl.uniform1f(
        timeLocation,
        elapsedBeforePause + (now - frameStart) / 1000,
      );
      gl.uniform2f(resolutionLocation, canvas.width, canvas.height);
      gl.uniform2f(mouseLocation, mouseX, mouseY);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      frameId = requestAnimationFrame(drawFrame);
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === "hidden") {
        if (frameId !== null) {
          cancelAnimationFrame(frameId);
          frameId = null;
          elapsedBeforePause +=
            Math.max(0, performance.now() - frameStart) / 1000;
        }
        return;
      }

      if (frameId === null && gl && contextAvailable) {
        frameStart = performance.now();
        frameId = requestAnimationFrame(drawFrame);
      }
    };

    let timeLocation: WebGLUniformLocation;
    let resolutionLocation: WebGLUniformLocation;
    let mouseLocation: WebGLUniformLocation;

    try {
      gl = canvas.getContext("webgl", {
        alpha: false,
        antialias: false,
        depth: false,
        stencil: false,
        powerPreference: "low-power",
      });
      if (!gl) return;

      const vertexShader = compileShader(gl, gl.VERTEX_SHADER, vertexShaderSource);
      let fragmentShader: WebGLShader | null = null;
      try {
        fragmentShader = compileShader(
          gl,
          gl.FRAGMENT_SHADER,
          fragmentShaderSource,
        );
        program = gl.createProgram();
        if (!program) throw new Error("Could not allocate a WebGL program.");

        gl.attachShader(program, vertexShader);
        gl.attachShader(program, fragmentShader);
        gl.linkProgram(program);
        if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
          throw new Error(
            gl.getProgramInfoLog(program) || "Unknown WebGL program linking error.",
          );
        }
      } finally {
        gl.deleteShader(vertexShader);
        if (fragmentShader) gl.deleteShader(fragmentShader);
      }

      const positionLocation = gl.getAttribLocation(program, "a_position");
      const resolvedTimeLocation = gl.getUniformLocation(program, "u_time");
      const resolvedResolutionLocation = gl.getUniformLocation(
        program,
        "u_resolution",
      );
      const resolvedMouseLocation = gl.getUniformLocation(program, "u_mouse");
      if (
        positionLocation < 0 ||
        !resolvedTimeLocation ||
        !resolvedResolutionLocation ||
        !resolvedMouseLocation
      ) {
        throw new Error("The shader program is missing a required input.");
      }
      timeLocation = resolvedTimeLocation;
      resolutionLocation = resolvedResolutionLocation;
      mouseLocation = resolvedMouseLocation;

      buffer = gl.createBuffer();
      if (!buffer) throw new Error("Could not allocate a WebGL vertex buffer.");
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(
        gl.ARRAY_BUFFER,
        new Float32Array([-1, -1, 3, -1, -1, 3]),
        gl.STATIC_DRAW,
      );
      gl.useProgram(program);
      gl.enableVertexAttribArray(positionLocation);
      gl.vertexAttribPointer(positionLocation, 2, gl.FLOAT, false, 0, 0);

      resizeCanvas();
      if (typeof ResizeObserver !== "undefined") {
        resizeObserver = new ResizeObserver(resizeCanvas);
        resizeObserver.observe(canvas);
      }
      window.addEventListener("resize", resizeCanvas);
      window.addEventListener("pointermove", updateMouse, { passive: true });
      document.addEventListener("visibilitychange", handleVisibilityChange);
      canvas.addEventListener("webglcontextlost", handleContextLost);
      canvas.dataset.ready = "true";

      if (document.visibilityState !== "hidden") {
        frameStart = performance.now();
        frameId = requestAnimationFrame(drawFrame);
      }
    } catch (error) {
      dispose();
      console.error(
        "Signature shader could not initialize; keeping the CSS gradient fallback.",
        error,
      );
      return;
    }

    return dispose;
  }, [reducedMotion]);

  return (
    <div className="signature-hero__shader" aria-hidden="true">
      <div className="signature-hero__fallback" />
      <canvas ref={canvasRef} className="signature-hero__canvas" />
    </div>
  );
}
