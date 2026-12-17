import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import CTABanner from "@/components/home/CTABanner";
import { breadcrumbSchema } from "@/lib/breadcrumb-schema";

const breadcrumbs = breadcrumbSchema([
  { name: "Home", url: "https://anchortech.org" },
  {
    name: "Case Studies",
    url: "https://anchortech.org/case-studies",
  },
]);

export const metadata: Metadata = {
  title: "Case studies",
  description:
    "Real businesses, real results: a taxidermy shop that took 27 calls from Google in a month, up 237%, and a therapy practice built from a logo into a full online presence.",
};

const headlineStats = [
  {
    number: "27 calls",
    label:
      "to Mickey Herring Taxidermy from Google in October 2026, up 237% from September",
  },
  {
    number: "0 to 1",
    label:
      "Speech Innovation NC went from no website at all to a full brand, site, and business email",
  },
  {
    number: "2",
    label: "live projects below, each one still running and still improving",
  },
];

const cases = [
  {
    kind: "Taxidermy · Website rebuild and Google profile",
    title: "Mickey Herring Taxidermy",
    image: "/case-studies/mickey-herring-taxidermy.jpg",
    alt: "Mickey Herring Taxidermy website",
    body: "This one started as a course project and never stopped improving: three full rebuilds as my skills grew, then a refreshed site and a verified Google profile that went live October 22, 2026, right as deer season opened. The October Google report, covering about a week and a half live, tells the story.",
    numbers: [
      { number: "27", label: "phone calls from Google, up 237%" },
      { number: "201", label: "found him in search, double September" },
      { number: "52", label: "asked Google for directions, up 44%" },
    ],
    href: "/case-studies/mickey-herring-taxidermy",
    linkText: "Read the full case study",
  },
  {
    kind: "Speech therapy · Brand and website, from scratch",
    title: "Speech Innovation NC",
    image: "/case-studies/speech-innovation-nc.png",
    alt: "Speech Innovation NC website",
    body: "They had a logo. Nothing else: no website, no business email, no online presence. What began as my senior capstone at Fort Hays State became the real thing: a full visual identity built around their logo, a website, a domain, hosting, and email that matches the business, launched end to end in five months.",
    numbers: [
      { number: "0 → 1", label: "no site to a live site" },
      {
        number: "5",
        label: "pieces built: brand, logo, website, email, hosting",
      },
      { number: "5 mo", label: "start to launch" },
    ],
    href: "/case-studies/speech-innovation-nc",
    linkText: "Read the full case study",
  },
];

export default function CaseStudiesIndex() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }}
      />
      <section className="bg-[#1a2e40] text-[#f2f2f2]">
        <div className="mx-auto max-w-5xl px-6 pt-24 pb-16 md:px-10 md:pt-32">
          <p className="font-mono text-sm tracking-wide text-[#d48549]">
            Case studies
          </p>
          <h1 className="mt-4 font-[family-name:var(--font-montserrat)] text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
            Real businesses. <span className="text-[#d48549]">Real results.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#f2f2f2]/70">
            Every project below is live and in use. A family taxidermy shop
            that now tops its area on Google, and a therapy practice built
            from a logo and nothing else.
          </p>

          <div className="mt-12 grid gap-6 sm:grid-cols-3">
            {headlineStats.map((stat) => (
              <div
                key={stat.number}
                className="rounded-lg border border-white/15 bg-white/5 p-5"
              >
                <p className="font-[family-name:var(--font-montserrat)] text-2xl font-extrabold">
                  {stat.number}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#f2f2f2]/60">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface text-text">
        <div className="mx-auto max-w-5xl px-6 py-16 md:px-10">
          {cases.map((item) => (
            <article
              key={item.title}
              className="mb-10 overflow-hidden rounded-lg border border-muted/30 bg-white md:flex"
            >
              <div className="relative aspect-[4/3] md:aspect-auto md:w-2/5">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  className="object-cover object-top"
                />
              </div>
              <div className="p-8 md:w-3/5">
                <p className="font-mono text-xs tracking-wide text-primary uppercase">
                  {item.kind}
                </p>
                <h2 className="mt-3 font-[family-name:var(--font-montserrat)] text-2xl font-bold text-text">
                  {item.title}
                </h2>
                <p className="mt-3 leading-relaxed text-text/70">{item.body}</p>
                <div className="mt-6 grid gap-4 sm:grid-cols-3">
                  {item.numbers.map((result) => (
                    <div key={result.label}>
                      <p className="font-[family-name:var(--font-montserrat)] text-2xl font-extrabold text-primary">
                        {result.number}
                      </p>
                      <p className="mt-1 text-xs text-text/70">{result.label}</p>
                    </div>
                  ))}
                </div>
                <Link
                  href={item.href}
                  className="mt-6 inline-block font-semibold text-primary underline decoration-[#d48549] decoration-2 underline-offset-4 transition hover:text-accent-strong"
                >
                  {item.linkText}
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <CTABanner />
    </main>
  );
}
