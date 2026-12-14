import type { Metadata } from "next";
import CheckupTool from "@/components/checkup/CheckupTool";

export const metadata: Metadata = {
  title: "Free Website Checkup | AnchorTech Innovations",
  description:
    "Paste your website address and get a plain-English report: does it answer, is it secure, how fast it arrives, whether it works on a phone, and whether customers can call you in one tap.",
};

export default function CheckupPage() {
  return (
    <main>
      <section className="bg-surface text-text">
        <div className="mx-auto max-w-4xl px-6 pt-28 pb-24 md:px-10 md:pt-36">
          <p className="font-mono text-sm tracking-wide text-text/70">
            AnchorTech Innovations // free checkup
          </p>
          <h1 className="mt-6 text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl">
            How healthy is your website, really?
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-text/70">
            Paste your website address below. The checkup visits your site the
            way a customer would and reports back in plain words: whether it
            answers, whether it is secure, how fast it arrives, whether it is
            set up for phones, and whether a customer can call you in one tap.
            No email required, nothing stored.
          </p>
          <div className="mt-10">
            <CheckupTool />
          </div>
        </div>
      </section>
    </main>
  );
}
