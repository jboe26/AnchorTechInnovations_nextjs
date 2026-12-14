import Link from "next/link";

// Entry card for the Package Finder. Sits on /pricing between the intro
// and the package tiers. One card, no new nav item.
export default function FinderCard() {
  return (
    <section className="bg-surface text-text">
      <div className="mx-auto max-w-6xl px-6 pb-4 md:px-10">
        <div className="flex flex-wrap items-center justify-between gap-6 rounded-xl bg-surface-dark px-6 py-7 text-surface sm:px-8">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight">
              Not sure which package fits?
            </h2>
            <p className="mt-1 text-surface/80">
              Answer 3 questions and land on the right one.
            </p>
          </div>
          <Link
            href="/finder"
            className="rounded-md bg-accent px-6 py-3 font-semibold whitespace-nowrap text-white transition hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-on-dark"
          >
            Find your package
          </Link>
        </div>
      </div>
    </section>
  );
}
