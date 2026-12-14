import type { Metadata } from "next";
import FinderTool from "@/components/finder/FinderTool";

export const metadata: Metadata = {
  title: "Package Finder | AnchorTech Innovations",
  description:
    "Answer three questions and land on the AnchorTech package that fits: a build tier for a new or replaced site, or a care plan for a site you already like.",
};

export default function FinderPage() {
  return (
    <main>
      <section className="bg-surface text-text">
        <div className="mx-auto max-w-3xl px-6 pt-28 pb-24 md:px-10 md:pt-36">
          <p className="font-mono text-sm tracking-wide text-text/70">
            AnchorTech Innovations // package finder
          </p>
          <h1 className="mt-6 text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl">
            Not sure which package fits?
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-text/70">
            Three questions. The finder lands you on the package that matches
            what you actually need, and tells you why. Prices come straight
            from the pricing page, so what you see here is what you see there.
          </p>
          <div className="mt-10">
            <FinderTool />
          </div>
        </div>
      </section>
    </main>
  );
}
