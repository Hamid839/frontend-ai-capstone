import type { Metadata } from "next";
import Link from "next/link";
import { ExperienceLoader } from "@/components/experience/ExperienceLoader";

export const metadata: Metadata = {
  title: "Interactive 3D Developer Workspace",
  description:
    "An accessible, procedural 3D developer workspace built for the FlyRank frontend engineering portfolio.",
};

export default function ExperiencePage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-12">
      <header className="mb-6 max-w-3xl">
        <p className="text-sm font-medium uppercase tracking-wider text-brand-400">
          FE-AA2 · Interactive 3D
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Developer workspace
        </h1>
        <p className="mt-3 leading-relaxed text-slate-400">
          Drag or swipe the scene to inspect a procedural 3D workspace.
          Use the controls below to change its accent, switch solid and
          wireframe modes, or reset the view.
        </p>
      </header>

      <ExperienceLoader />

      <div className="mt-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <p className="max-w-2xl text-sm leading-relaxed text-slate-400">
          This experience uses simple geometry and restrained lighting rather
          than external 3D models or textures. It remains usable as a static
          fallback when WebGL or low-power conditions prevent rendering.
        </p>
        <Link
          href="/work"
          className="inline-flex min-h-11 items-center rounded-lg border border-slate-700 px-4 text-sm font-medium text-slate-200 transition hover:border-slate-500 hover:bg-slate-900"
        >
          Back to project portfolio
        </Link>
      </div>
    </div>
  );
}
