import Link from "next/link";

// Entry card for gift cards. Sits on /products between the intro and the
// product grid. One card, no new nav item.
export default function GiftCard() {
  return (
    <section className="bg-surface text-text">
      <div className="mx-auto max-w-6xl px-6 pb-4 md:px-10">
        <div className="flex flex-wrap items-center justify-between gap-6 rounded-xl bg-surface-dark px-6 py-7 text-surface sm:px-8">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight">
              Give tech help as a gift
            </h2>
            <p className="mt-1 text-surface/80">
              An hour of one-on-one help or a class seat, delivered by email
              with your note.
            </p>
          </div>
          <Link
            href="/gift"
            className="rounded-md bg-accent px-6 py-3 font-semibold whitespace-nowrap text-white transition hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-on-dark"
          >
            Buy a gift card
          </Link>
        </div>
      </div>
    </section>
  );
}
