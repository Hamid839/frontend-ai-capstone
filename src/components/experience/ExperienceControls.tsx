"use client";

export type Accent = "indigo" | "emerald" | "amber";

export type ExperienceControlsProps = {
  accent: Accent;
  wireframe: boolean;
  onAccentChange: (accent: Accent) => void;
  onWireframeChange: (wireframe: boolean) => void;
  onReset: () => void;
  onRotateLeft: () => void;
  onRotateRight: () => void;
};

const accents: Array<{ id: Accent; label: string; swatch: string }> = [
  { id: "indigo", label: "Indigo", swatch: "bg-indigo-500" },
  { id: "emerald", label: "Emerald", swatch: "bg-emerald-500" },
  { id: "amber", label: "Amber", swatch: "bg-amber-500" },
];

export function ExperienceControls({
  accent,
  wireframe,
  onAccentChange,
  onWireframeChange,
  onReset,
  onRotateLeft,
  onRotateRight,
}: ExperienceControlsProps) {
  return (
    <div
      className="flex flex-col gap-4 rounded-b-xl border-t border-slate-800 bg-slate-950 px-4 py-4 sm:flex-row sm:items-center sm:justify-between"
      aria-label="Workspace controls"
    >
      <fieldset>
        <legend className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
          Accent colour
        </legend>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={onRotateLeft}
            className="inline-flex min-h-11 items-center justify-center rounded-lg border border-slate-700 px-4 text-sm font-medium text-slate-200 transition hover:border-slate-500 hover:bg-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400"
            aria-label="Rotate workspace left"
          >
            Rotate left
          </button>
          <button
            type="button"
            onClick={onRotateRight}
            className="inline-flex min-h-11 items-center justify-center rounded-lg border border-slate-700 px-4 text-sm font-medium text-slate-200 transition hover:border-slate-500 hover:bg-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400"
            aria-label="Rotate workspace right"
          >
            Rotate right
          </button>
          {accents.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={accent === item.id}
              aria-label={`Use ${item.label} accent`}
              onClick={() => onAccentChange(item.id)}
              className={`inline-flex min-h-11 items-center gap-2 rounded-lg border px-3 text-sm font-medium transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400 ${
                accent === item.id
                  ? "border-slate-500 bg-slate-800 text-white"
                  : "border-slate-700 bg-slate-950 text-slate-300 hover:bg-slate-900"
              }`}
            >
              <span
                aria-hidden="true"
                className={`h-3 w-3 rounded-full ${item.swatch}`}
              />
              {item.label}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          aria-pressed={wireframe}
          onClick={() => onWireframeChange(!wireframe)}
          className="inline-flex min-h-11 items-center justify-center rounded-lg border border-slate-700 px-4 text-sm font-medium text-slate-200 transition hover:border-slate-500 hover:bg-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400"
        >
          {wireframe ? "Use solid mode" : "Use wireframe mode"}
        </button>
        <button
          type="button"
          onClick={onReset}
          className="inline-flex min-h-11 items-center justify-center rounded-lg bg-brand-600 px-4 text-sm font-medium text-white transition hover:bg-brand-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400"
        >
          Reset view
        </button>
      </div>
    </div>
  );
}
