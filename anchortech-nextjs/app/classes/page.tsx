import Link from "next/link";
import Section from "@/components/home/Section";
import CTABanner from "@/components/home/CTABanner";
import TopicRequestForm from "@/components/classes/TopicRequestForm";
import { classTopics, classPriceLabel } from "@/lib/data/classes";
import { getScheduledClasses } from "@/lib/data/classes-db";
import { breadcrumbSchema } from "@/lib/breadcrumb-schema";

const breadcrumbs = breadcrumbSchema([
  { name: "Home", url: "https://anchortech.org" },
  { name: "Classes", url: "https://anchortech.org/classes" },
]);

export const metadata = {
  title: "Technology Classes",
  description:
    "Friendly, hands-on technology classes for adults at community centers and libraries across the Carolinas. Your first class is free, then $10. Register online in under a minute.",
  openGraph: {
    title: "Technology Classes | AnchorTech Innovations",
    description:
      "Friendly, hands-on technology classes for adults. First class free, then $10. Bring your phone or tablet and your questions.",
    url: "https://anchortech.org/classes",
  },
  twitter: {
    title: "Technology Classes | AnchorTech Innovations",
    description:
      "Friendly, hands-on technology classes for adults. First class free, then $10.",
  },
};

const glanceItems = [
  { big: "1 hour", small: "Start to finish, no homework" },
  { big: "20 seats max", small: "Small enough that everyone gets help" },
  { big: "Your own device", small: "You learn on the phone or tablet you use every day" },
  { big: "Free to host", small: "No cost and no contract for centers" },
];

const hourParts = [
  {
    minutes: "10 min",
    title: "The short version",
    text: "What the class covers and why it matters, in plain language, before anyone touches a button.",
  },
  {
    minutes: "25 min",
    title: "Guided hands-on",
    text: "I walk you through it, step by step, on your own phone or tablet. Nobody gets left behind.",
  },
  {
    minutes: "15 min",
    title: "Try it yourself",
    text: "You practice with help right there, so it sticks after you get home.",
  },
  {
    minutes: "10 min",
    title: "Questions",
    text: "The questions you have been saving up, answered on the spot.",
  },
];

const faqs = [
  {
    q: "Do I need to bring anything?",
    a: "Your phone or tablet and any questions you have been saving up. I bring everything else: the lesson, printed handouts, and take home checklist cards.",
  },
  {
    q: "I am not good with technology. Will I keep up?",
    a: "Yes. These classes are built for beginners, in plain language, at a pace where nobody gets left behind. If you can make a phone call, you can take a class.",
  },
  {
    q: "How does the free first class work?",
    a: "Your first class with AnchorTech is free. Register with your name and email and the free class is applied automatically when you sign up. No card and no payment needed. After that, classes are $10 each, paid through a secure link at registration.",
  },
  {
    q: "What happens if a class does not fill up?",
    a: "A class runs once 5 or more people are registered. If fewer sign up, it rolls to the next date and everyone registered hears from me directly.",
  },
  {
    q: "Can my center or group host a class?",
    a: "Yes. Hosting costs your organization nothing and there is no contract. The first session for a new partner is free, so you can gauge interest before scheduling more. I handle registration. Email joshboepple@anchortech.org to set it up.",
  },
];

// The class list comes from the database on every request, so a newly
// booked class appears here the moment its row is added.
export const dynamic = "force-dynamic";

export default async function Classes() {
  const scheduledClasses = await getScheduledClasses();
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }}
      />
      <section className="bg-surface text-text">
        <div className="mx-auto max-w-3xl px-6 pt-24 pb-20 text-center md:px-10 md:pt-32 md:pb-24">
          <p className="font-mono text-sm tracking-wide text-text/70">
            AnchorTech Innovations // classes
          </p>
          <h1 className="mt-6 font-[family-name:var(--font-montserrat)] text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
            Technology Classes for Everyone
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-text/70">
            Friendly, hands-on technology classes at community centers and
            libraries across the Carolinas. Your first class is free. Register
            below with your email and you are in.
          </p>
        </div>
      </section>

      <Section id="upcoming" index={1} label="upcoming classes">
        <h2 className="font-[family-name:var(--font-montserrat)] text-3xl font-extrabold tracking-tight text-text">
          Upcoming classes
        </h2>
        {scheduledClasses.length === 0 ? (
          <div className="mt-8 rounded-md border border-muted/30 bg-white p-6">
            <p className="leading-relaxed text-text/80">
              New classes are being scheduled now with community centers and
              libraries across the area, and dates appear here as soon as they
              are set. Want a class near you? Request a topic below. When
              enough people in one place ask, that is the next class I
              schedule there.
            </p>
          </div>
        ) : (
          <div className="mt-8 grid gap-5">
            {scheduledClasses.map((c) => (
              <div
                key={c.slug}
                className="flex flex-col justify-between gap-4 rounded-md border border-muted/30 border-l-4 border-l-primary bg-white p-6 sm:flex-row sm:items-center"
              >
                <div>
                  <h3 className="font-[family-name:var(--font-montserrat)] text-xl font-bold text-text">
                    {c.title}
                  </h3>
                  <p className="mt-1 leading-relaxed text-text/70">
                    {c.venue} · {c.address}
                    <br />
                    {c.dateLabel} · {c.timeLabel}
                  </p>
                  <span className="mt-3 inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-bold tracking-wide text-primary">
                    FIRST CLASS FREE · THEN {classPriceLabel(c)}
                  </span>
                </div>
                <Link
                  href={`/classes/${c.slug}`}
                  className="shrink-0 rounded-md bg-accent px-6 py-3 text-center font-[family-name:var(--font-montserrat)] text-base font-bold text-white transition hover:bg-accent-strong"
                >
                  Details &amp; Register
                </Link>
              </div>
            ))}
          </div>
        )}
      </Section>
      
      <Section id="glance" index={2} label="at a glance">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {glanceItems.map((item) => (
            <div
              key={item.big}
              className="rounded-md border border-muted/30 bg-white p-6"
            >
              <p className="font-[family-name:var(--font-montserrat)] text-2xl font-extrabold tracking-tight text-text">
                {item.big}
              </p>
              <p className="mt-2 leading-relaxed text-text/70">{item.small}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section id="how" index={3} label="how a class runs" bg="dark">
        <h2 className="font-[family-name:var(--font-montserrat)] text-3xl font-extrabold tracking-tight">
          One hour, four parts
        </h2>
        <p className="mt-4 max-w-2xl leading-relaxed text-surface/80">
          Every class runs the same way, so you always know what to expect.
          Most of the hour is spent with your device in your hands, not
          watching slides.
        </p>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {hourParts.map((part) => (
            <div key={part.title} className="rounded-md bg-white/[0.05] p-6">
              <p className="font-mono text-sm tracking-wide text-accent">
                {part.minutes}
              </p>
              <h3 className="mt-2 font-[family-name:var(--font-montserrat)] text-xl font-bold text-surface">
                {part.title}
              </h3>
              <p className="mt-2 leading-relaxed text-surface/80">
                {part.text}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section id="pricing" index={4} label="pricing">
        <h2 className="font-[family-name:var(--font-montserrat)] text-3xl font-extrabold tracking-tight text-text">
          Simple pricing
        </h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          <div className="rounded-md border border-muted/30 border-t-4 border-t-accent bg-white p-6">
            <h3 className="font-[family-name:var(--font-montserrat)] text-xl font-bold text-text">
              Your first class
            </h3>
            <p className="mt-3 font-[family-name:var(--font-montserrat)] text-4xl font-extrabold tracking-tight text-text">
              Free
            </p>
            <p className="mt-3 leading-relaxed text-text/80">
              Every new attendee starts free. Register with your name and
              email and the free class is applied automatically. No card, no
              payment, no catch.
            </p>
          </div>
          <div className="rounded-md border border-muted/30 border-t-4 border-t-primary bg-white p-6">
            <h3 className="font-[family-name:var(--font-montserrat)] text-xl font-bold text-text">
              Every class after
            </h3>
            <p className="mt-3 font-[family-name:var(--font-montserrat)] text-4xl font-extrabold tracking-tight text-text">
              $10
            </p>
            <p className="mt-3 leading-relaxed text-text/80">
              Paid through a secure link when you register. That is the whole
              price: no upsells, no materials fee, nothing at the door.
            </p>
          </div>
          <div className="rounded-md border border-muted/30 border-t-4 border-t-primary bg-white p-6">
            <h3 className="font-[family-name:var(--font-montserrat)] text-xl font-bold text-text">
              Senior living communities
            </h3>
            <p className="mt-3 font-[family-name:var(--font-montserrat)] text-4xl font-extrabold tracking-tight text-text">
              First session free
            </p>
            <p className="mt-3 leading-relaxed text-text/80">
              Sessions are arranged with each community directly, and there
              is never a cost to residents.
            </p>
          </div>
        </div>
        <p className="mt-6 max-w-2xl leading-relaxed text-text/70">
          A class runs once 5 or more people are registered. If fewer sign
          up, it rolls to the next date and everyone registered hears from me
          directly.
        </p>
      </Section>

      <Section id="topics" index={5} label="class topics" bg="dark">
        <h2 className="font-[family-name:var(--font-montserrat)] text-3xl font-extrabold tracking-tight">
          What gets taught
        </h2>
        <p className="mt-4 max-w-2xl leading-relaxed text-surface/80">
          These are the starting points, not a limit. Every class is one hour,
          plain language, and hands on, with time for every question.
        </p>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {classTopics.map((t) => (
            <div key={t.title} className="rounded-md bg-white/[0.05] p-6">
              <h3 className="font-[family-name:var(--font-montserrat)] text-xl font-bold text-surface">
                {t.title}
              </h3>
              <p className="mt-2 leading-relaxed text-surface/80">{t.blurb}</p>
              <ul className="mt-4 space-y-2 leading-relaxed text-surface/80">
                {t.learn.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-2 w-2 shrink-0 rounded-full bg-accent"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className="rounded-md bg-accent p-6">
            <h3 className="font-[family-name:var(--font-montserrat)] text-xl font-bold text-surface-dark">
              And more, built around what you ask about
            </h3>
            <p className="mt-2 leading-relaxed text-surface-dark/80">
              If a topic is not listed, ask for it in the form below. New
              classes get built from real requests, not from a fixed catalog.
            </p>
          </div>
        </div>
      </Section>

      <Section id="centers" index={6} label="for centers">
        <h2 className="font-[family-name:var(--font-montserrat)] text-3xl font-extrabold tracking-tight text-text">
          Hosting a class costs your center nothing
        </h2>
        <p className="mt-4 max-w-2xl leading-relaxed text-text/70">
          No cost to your organization and no contract. The first session for
          a new partner is free, so you can gauge interest before scheduling
          more. I handle registration and bring the lesson, printed handouts,
          and take home checklist cards. Attendees bring their own phone or
          tablet and learn on the device they use every day.
        </p>
        <p className="mt-4 max-w-2xl leading-relaxed text-text/70">
          To set up a first session, email me at{" "}
          <a
            href="mailto:joshboepple@anchortech.org"
            className="font-bold text-primary underline"
          >
            joshboepple@anchortech.org
          </a>{" "}
          or call (803) 331-0716.
        </p>
      </Section>

      <Section id="faq" index={7} label="questions">
        <h2 className="font-[family-name:var(--font-montserrat)] text-3xl font-extrabold tracking-tight text-text">
          Common questions
        </h2>
        <div className="mt-8 max-w-3xl space-y-4">
          {faqs.map((f) => (
            <details
              key={f.q}
              className="rounded-md border border-muted/30 bg-white p-6"
            >
              <summary className="cursor-pointer font-[family-name:var(--font-montserrat)] text-lg font-bold text-text">
                {f.q}
              </summary>
              <p className="mt-3 leading-relaxed text-text/80">{f.a}</p>
            </details>
          ))}
        </div>
      </Section>

      <Section id="request" index={8} label="request a topic">
        <h2 className="font-[family-name:var(--font-montserrat)] text-3xl font-extrabold tracking-tight text-text">
          Do not see the topic you want?
        </h2>
        <p className="mt-4 max-w-2xl leading-relaxed text-text/70">
          Tell me what you want to learn and where you are. Requests shape the
          schedule directly.
        </p>
        <div className="mt-8 max-w-2xl rounded-md border border-muted/30 bg-white p-6">
          <TopicRequestForm />
        </div>
      </Section>

      <CTABanner />
    </main>
  );
}
