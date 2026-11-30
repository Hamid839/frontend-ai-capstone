import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-3xl flex-1 items-center px-4 py-16 sm:px-6">
      <section
        className="w-full rounded-xl border border-slate-800 bg-slate-900/50 p-6 sm:p-8"
        aria-labelledby="not-found-heading"
      >
        <p className="text-sm font-semibold uppercase tracking-wider text-brand-400">
          404
        </p>
        <h1
          id="not-found-heading"
          className="mt-2 text-3xl font-bold tracking-tight text-white"
        >
          Page not found
        </h1>
        <p className="mt-4 max-w-xl leading-relaxed text-slate-400">
          The page you requested does not exist or may have moved.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/"
            className="inline-flex min-h-11 items-center rounded-lg bg-brand-600 px-5 text-sm font-medium text-white transition hover:bg-brand-500"
          >
            Return home
          </Link>
          <Link
            href="/work"
            className="inline-flex min-h-11 items-center rounded-lg border border-slate-700 px-5 text-sm font-medium text-slate-200 transition hover:border-slate-500 hover:bg-slate-900"
          >
            Browse work
          </Link>
          <Link
            href="/contact"
            className="inline-flex min-h-11 items-center rounded-lg border border-slate-700 px-5 text-sm font-medium text-slate-200 transition hover:border-slate-500 hover:bg-slate-900"
          >
            Contact Hamid
          </Link>
        </div>
      </section>
    </div>
  );
}
