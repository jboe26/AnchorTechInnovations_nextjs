import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Gift sent | AnchorTech Innovations",
};

export default function GiftSuccessPage() {
  return (
    <main>
      <section className="bg-surface text-text">
        <div className="mx-auto max-w-3xl px-6 pt-28 pb-24 text-center md:px-10 md:pt-36">
          <p className="font-mono text-sm tracking-wide text-text/70">
            AnchorTech Innovations // gift card
          </p>
          <h1 className="mt-6 text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl">
            Your gift is on its way.
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-text/70">
            Once the payment clears, the gift lands in their inbox with your
            note and a simple code. They give me the code when they are
            ready, and we set a time. A receipt is on its way to your email
            too.
          </p>
          <Link
            href="/"
            className="mt-9 inline-block rounded-md bg-accent px-8 py-3.5 font-semibold text-white transition hover:opacity-90"
          >
            Back to the homepage
          </Link>
        </div>
      </section>
    </main>
  );
}
