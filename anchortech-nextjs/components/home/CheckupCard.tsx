import Link from "next/link";

// Entry card for the free Site Checkup. Sits directly under the homepage
// hero, above WhyWorkTogether. One card, no new nav item.
export default function CheckupCard() {
  return (
    <section className="bg-surface text-text">
      <div className="mx-auto max-w-6xl px-6 pb-4 md:px-10">
        <div className="flex flex-wrap items-center justify-between gap-6 rounded-xl bg-surface-dark px-6 py-7 text-surface sm:px-8">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight">
              Already have a website?
            </h2>
            <p className="mt-1 text-surface/80">
              Run a free checkup and get a plain-English report: speed, phone,
              security, what is broken.
            </p>
          </div>
          <Link
            href="/checkup"
            className="rounded-md bg-accent px-6 py-3 font-semibold whitespace-nowrap text-white transition hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-on-dark"
          >
            Run the free checkup
          </Link>
        </div>
      </div>
    </section>
  );
}
