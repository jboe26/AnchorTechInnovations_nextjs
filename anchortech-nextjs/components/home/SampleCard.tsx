import Link from "next/link";

// Entry card for the Instant Sample. Sits on the homepage under the
// Checkup card. One card, no new nav item.
export default function SampleCard() {
  return (
    <section className="bg-surface text-text">
      <div className="mx-auto max-w-6xl px-6 pb-4 md:px-10">
        <div className="flex flex-wrap items-center justify-between gap-6 rounded-xl bg-surface-dark px-6 py-7 text-surface sm:px-8">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight">
              No website yet? See yours in seconds.
            </h2>
            <p className="mt-1 text-surface/80">
              Answer 5 quick questions and watch a first sketch of your
              homepage build itself.
            </p>
          </div>
          <Link
            href="/sample"
            className="rounded-md bg-accent px-6 py-3 font-semibold whitespace-nowrap text-white transition hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-on-dark"
          >
            Try the instant sample
          </Link>
        </div>
      </div>
    </section>
  );
}
