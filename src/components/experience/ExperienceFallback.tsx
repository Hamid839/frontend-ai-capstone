"use client";

import type { Accent } from "./ExperienceControls";

type Props = {
  accent: Accent;
  reason?: "loading" | "low-power" | "unavailable";
};

const accentStyles: Record<Accent, { accent: string; glow: string }> = {
  indigo: { accent: "border-indigo-400 bg-indigo-500/30", glow: "bg-indigo-400" },
  emerald: { accent: "border-emerald-400 bg-emerald-500/30", glow: "bg-emerald-400" },
  amber: { accent: "border-amber-400 bg-amber-500/30", glow: "bg-amber-400" },
};

export function ExperienceFallback({ accent, reason = "loading" }: Props) {
  const colors = accentStyles[accent];
  const message =
    reason === "low-power"
      ? "3D rendering is paused for this low-power or data-saving context."
      : reason === "unavailable"
        ? "WebGL is unavailable. The workspace is shown as a responsive preview."
        : "Preparing the 3D workspace…";

  return (
    <div
      className="relative flex h-full min-h-[320px] items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_50%_20%,rgba(99,102,241,0.16),transparent_45%),linear-gradient(145deg,#020617,#0f172a)] px-6"
    >
      <div
        className="w-full max-w-[420px]"
        role="img"
        aria-label="Static preview of a developer workspace"
      >
        <div className="mx-auto w-[82%] rounded-lg border border-slate-700 bg-slate-900 p-3 shadow-2xl">
          <div className="flex items-center gap-1.5 border-b border-slate-700 pb-2">
            <span className="h-2 w-2 rounded-full bg-rose-400" />
            <span className="h-2 w-2 rounded-full bg-amber-400" />
            <span className={`h-2 w-2 rounded-full ${colors.glow}`} />
          </div>
          <div className="mt-3 grid grid-cols-[1fr_3fr] gap-3">
            <div className="space-y-2">
              <div className="h-2 rounded bg-slate-700" />
              <div className="h-2 rounded bg-slate-700" />
              <div className="h-2 rounded bg-slate-700" />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className={`h-16 rounded border ${colors.accent}`} />
              <div className="h-16 rounded border border-slate-700 bg-slate-950" />
            </div>
          </div>
        </div>
        <div className="mx-auto mt-2 h-3 w-[52%] rounded-t-md bg-slate-700" />
        <div className="mx-auto h-3 w-[70%] rounded-md border border-slate-700 bg-slate-800" />
        <p
          className="mt-5 text-center text-sm leading-relaxed text-slate-300"
          role="status"
        >
          {message}
        </p>
      </div>
    </div>
  );
}
