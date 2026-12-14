import type { Metadata } from "next";
import GiftTool from "@/components/gift/GiftTool";

export const metadata: Metadata = {
  title: "Give Tech Help as a Gift | AnchorTech Innovations",
  description:
    "Gift an hour of one-on-one tech help or a seat in a tech class. Delivered by email with your note and a simple code to redeem.",
};

export default function GiftPage() {
  return (
    <main>
      <section className="bg-surface text-text">
        <div className="mx-auto max-w-3xl px-6 pt-28 pb-24 md:px-10 md:pt-36">
          <p className="font-mono text-sm tracking-wide text-text/70">
            AnchorTech Innovations // gift card
          </p>
          <h1 className="mt-6 text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl">
            Give tech help as a gift.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-text/70">
            For the parent whose phone confuses them, the friend starting a
            business, the neighbor with a laptop that crawls. Pick the gift,
            write a note, and it lands in their inbox with a simple code.
            They give me the code when they are ready, and we set a time.
          </p>
          <div className="mt-10">
            <GiftTool />
          </div>
        </div>
      </section>
    </main>
  );
}
