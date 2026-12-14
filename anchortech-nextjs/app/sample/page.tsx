import type { Metadata } from "next";
import SampleBuilder from "@/components/sample/SampleBuilder";

export const metadata: Metadata = {
  title: "Instant Sample Homepage | AnchorTech Innovations",
  description:
    "Answer five questions and see a first sketch of your homepage, built in seconds. The real sample homepage is hand-built by Josh Boepple at AnchorTech Innovations.",
};

export default function SamplePage() {
  return (
    <main>
      <section className="bg-surface text-text">
        <div className="mx-auto max-w-6xl px-6 pt-28 pb-24 md:px-10 md:pt-36">
          <p className="font-mono text-sm tracking-wide text-text/70">
            AnchorTech Innovations // instant sample
          </p>
          <h1 className="mt-6 text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl">
            See your business on a homepage.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-text/70">
            Five quick answers, and a first sketch of your homepage builds
            itself as you type. It is a sketch, not a finished site. It
            exists so you can react to something real instead of picturing
            it.
          </p>
          <div className="mt-10">
            <SampleBuilder />
          </div>
        </div>
      </section>
    </main>
  );
}
