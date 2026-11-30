"use client";

import dynamic from "next/dynamic";
import { Component, useEffect, useRef, useState, type ErrorInfo, type ReactNode } from "react";
import { ExperienceControls, type Accent } from "./ExperienceControls";
import { ExperienceFallback } from "./ExperienceFallback";

const DeveloperWorkspace = dynamic(
  () => import("./DeveloperWorkspace").then((module) => module.DeveloperWorkspace),
  {
    ssr: false,
    loading: () => <ExperienceFallback accent="indigo" reason="loading" />,
  },
);

type NavigatorWithDataInfo = Navigator & {
  connection?: {
    saveData?: boolean;
  };
};

type NavigatorWithMemory = Navigator & {
  deviceMemory?: number;
};

function hasWorkingWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      canvas.getContext("webgl2") ||
      canvas.getContext("webgl") ||
      canvas.getContext("experimental-webgl"),
    );
  } catch {
    return false;
  }
}

function isLowPowerContext(): boolean {
  if (typeof navigator === "undefined") return false;
  const saveData = (navigator as NavigatorWithDataInfo).connection?.saveData;
  const memory = (navigator as NavigatorWithMemory).deviceMemory;
  return Boolean(saveData || memory !== undefined && memory <= 4 || navigator.hardwareConcurrency !== undefined && navigator.hardwareConcurrency <= 4);
}

function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

class SceneErrorBoundary extends Component<
  { children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("3D workspace rendering failed", error, info);
  }

  render() {
    if (this.state.failed) {
      return <ExperienceFallback accent="indigo" reason="unavailable" />;
    }
    return this.props.children;
  }
}

export function ExperienceLoader() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);
  const [inView, setInView] = useState(false);
  const [accent, setAccent] = useState<Accent>("indigo");
  const [wireframe, setWireframe] = useState(false);
  const [resetSignal, setResetSignal] = useState(0);
  const [rotationSignal, setRotationSignal] = useState(0);
  const [rotationDirection, setRotationDirection] = useState<-1 | 1>(1);
  const [fallbackReason, setFallbackReason] = useState<
    "loading" | "low-power" | "unavailable"
  >("loading");

  useEffect(() => {
    if (!hasWorkingWebGL()) {
      setFallbackReason("unavailable");
      return;
    }
    if (isLowPowerContext()) {
      setFallbackReason("low-power");
      return;
    }

    if (typeof IntersectionObserver === "undefined") {
      setShouldLoad(true);
      setInView(true);
      return;
    }

    const element = containerRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
        if (entry.isIntersecting) setShouldLoad(true);
      },
      { rootMargin: "200px 0px", threshold: 0.1 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const canRenderScene =
    fallbackReason === "loading" &&
    shouldLoad &&
    inView;

  return (
    <section aria-label="Interactive developer workspace">
      <div
        ref={containerRef}
        className="h-[420px] overflow-hidden rounded-t-xl border border-slate-800 sm:h-[500px]"
      >
        {fallbackReason === "loading" ? (
          canRenderScene ? (
            <SceneErrorBoundary>
              <DeveloperWorkspace
                accent={accent}
                wireframe={wireframe}
                resetSignal={resetSignal}
                rotationSignal={rotationSignal}
                rotationDirection={rotationDirection}
                reducedMotion={prefersReducedMotion()}
              />
            </SceneErrorBoundary>
          ) : (
            <ExperienceFallback accent={accent} reason="loading" />
          )
        ) : (
          <ExperienceFallback accent={accent} reason={fallbackReason} />
        )}
      </div>
      <ExperienceControls
        accent={accent}
        wireframe={wireframe}
        onAccentChange={setAccent}
        onWireframeChange={setWireframe}
        onReset={() => setResetSignal((value) => value + 1)}
        onRotateLeft={() => {
          setRotationDirection(-1);
          setRotationSignal((value) => value + 1);
        }}
        onRotateRight={() => {
          setRotationDirection(1);
          setRotationSignal((value) => value + 1);
        }}
      />
    </section>
  );
}
