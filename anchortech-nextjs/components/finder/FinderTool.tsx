"use client";

import { useState } from "react";
import Link from "next/link";
import { tiers, supportPlans } from "@/lib/data/pricing";

// Package Finder: three questions, then a recommendation drawn from the
// same pricing data the pricing page uses, so the numbers can never drift
// apart. The logic is a small decision tree, explained in plain words on
// the result card.

type Answers = {
  start?: string;
  scope?: string;
  change?: string;
  care?: string;
};

const QUESTIONS: {
  id: keyof Answers;
  title: string;
  showIf?: (a: Answers) => boolean;
  options: { value: string; label: string; hint: string }[];
}[] = [
  {
    id: "start",
    title: "Where are you starting from?",
    options: [
      { value: "none", label: "No website yet", hint: "Starting from scratch" },
      { value: "replace", label: "A website that needs replacing", hint: "It exists, but it is not working for you" },
      { value: "keep", label: "A website I like", hint: "It just needs looking after" },
    ],
  },
  {
    id: "scope",
    title: "What does the site need to do?",
    showIf: (a) => a.start === "none" || a.start === "replace",
    options: [
      { value: "present", label: "Mostly present the business", hint: "Who you are, what you offer, how to reach you" },
      { value: "act", label: "Take bookings, orders, or signups", hint: "Customers do something, not just read" },
      { value: "lots", label: "That, plus extras", hint: "A shop, classes, memberships, or a lot of pages" },
    ],
  },
  {
    id: "change",
    title: "How often does the site change?",
    showIf: (a) => a.start === "keep",
    options: [
      { value: "rarely", label: "Rarely", hint: "Mostly it should just stay up and safe" },
      { value: "monthly", label: "Something most months", hint: "New pages, seasonal updates, small projects" },
      { value: "central", label: "It is central to the business", hint: "The site is part of how the work gets done" },
    ],
  },
  {
    id: "care",
    title: "After it is live, do you want it looked after?",
    showIf: (a) => a.start === "none" || a.start === "replace",
    options: [
      { value: "yes", label: "Yes, keep it looked after", hint: "Updates, backups, and small edits handled" },
      { value: "no", label: "Just the build", hint: "Hand it over and I will take it from there" },
    ],
  },
];

function recommend(a: Answers) {
  if (a.start === "keep") {
    const plan =
      a.change === "monthly"
        ? supportPlans.find((p) => p.id === "anchorcare-plus")!
        : a.change === "central"
          ? supportPlans.find((p) => p.id === "alliance")!
          : supportPlans.find((p) => p.id === "anchorcare")!;
    return {
      kind: "plan" as const,
      name: plan.name,
      price: plan.price + plan.cadence,
      note: plan.yearlyNote,
      subtitle: plan.tagline,
      description: plan.description,
      why:
        a.change === "monthly"
          ? "You said the site changes most months. This plan covers the upkeep and adds dedicated hours each month for the changes themselves."
          : a.change === "central"
            ? "You said the site is central to the business. This is the partnership tier, built for a site that carries real work."
            : "You said the site rarely changes. This plan keeps it backed up, secure, and fixed fast if something breaks, without paying for hours you will not use.",
    };
  }
  const tier =
    a.scope === "lots"
      ? tiers.find((t) => t.title === "Anchor Elevate")!
      : a.scope === "act"
        ? tiers.find((t) => t.title === "Anchor Growth")!
        : tiers.find((t) => t.title === "Anchor Foundation")!;
  return {
    kind: "tier" as const,
    name: tier.title,
    price: tier.price,
    note: tier.priceNote ?? "",
    subtitle: tier.subtitle,
    description: tier.description,
    why:
      a.scope === "lots"
        ? "You said the site needs to do a lot: bookings or orders plus extras like a shop or classes. That is the fully customized tier, sized for it."
        : a.scope === "act"
          ? "You said customers need to do something on the site, not just read. That takes forms and automations, which is where this tier starts."
          : "You said the site mostly needs to present the business clearly. That is exactly what this tier is built for, no more than you need.",
    careLine:
      a.care === "yes"
        ? "Good news on the looking after: the first year of AnchorCare is free with every build."
        : "If you change your mind later, AnchorCare can be added any time, including to a site I did not build.",
  };
}

export default function FinderTool() {
  const [answers, setAnswers] = useState<Answers>({});
  const visible = QUESTIONS.filter((q) => !q.showIf || q.showIf(answers));
  const current = visible.find((q) => answers[q.id] === undefined);
  const result = !current ? recommend(answers) : null;

  function pick(id: keyof Answers, value: string) {
    setAnswers((prev) => {
      const next: Answers = { ...prev, [id]: value };
      // Changing an early answer can invalidate later ones; clear any
      // answer whose question no longer applies.
      for (const q of QUESTIONS) {
        if (q.showIf && !q.showIf(next)) delete next[q.id];
      }
      return next;
    });
  }

  function restart() {
    setAnswers({});
  }

  return (
    <div>
      {current && (
        <div>
          <p className="font-mono text-sm text-text/60">
            Question {visible.indexOf(current) + 1} of {visible.length}
          </p>
          <h2 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl">
            {current.title}
          </h2>
          <div className="mt-6 grid gap-3">
            {current.options.map((o) => (
              <button
                key={o.value}
                onClick={() => pick(current.id, o.value)}
                className="rounded-lg border-2 border-muted/30 bg-white px-5 py-4 text-left transition hover:border-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <span className="block font-semibold">{o.label}</span>
                <span className="mt-0.5 block text-sm text-text/70">{o.hint}</span>
              </button>
            ))}
          </div>
          {visible.indexOf(current) > 0 && (
            <button
              onClick={() => {
                const prev = visible[visible.indexOf(current) - 1];
                pick(prev.id, "");
                setAnswers((p) => {
                  const n = { ...p };
                  delete n[prev.id];
                  return n;
                });
              }}
              className="mt-5 text-sm font-semibold text-primary underline"
            >
              Back a question
            </button>
          )}
        </div>
      )}

      {result && (
        <div>
          <p className="font-mono text-sm tracking-wide text-text/60">
            Your match
          </p>
          <div className="mt-4 rounded-xl border-2 border-primary/30 bg-white p-6 sm:p-8">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <h2 className="text-3xl font-extrabold tracking-tight">{result.name}</h2>
              <p className="text-2xl font-extrabold">
                {result.price}
                <span className="ml-2 text-sm font-semibold text-text/60">
                  {result.kind === "tier" ? "one-time" : ""}
                </span>
              </p>
            </div>
            {result.note && <p className="mt-1 text-sm text-text/60">{result.note}</p>}
            <p className="mt-3 font-semibold text-primary">{result.subtitle}</p>
            <p className="mt-2 leading-relaxed text-text/70">{result.description}</p>
            <div className="mt-5 rounded-lg bg-surface px-5 py-4">
              <p className="text-sm font-bold tracking-wide">WHY THIS ONE</p>
              <p className="mt-1 leading-relaxed text-text/80">{result.why}</p>
              {"careLine" in result && result.careLine && (
                <p className="mt-2 leading-relaxed text-text/80">{result.careLine}</p>
              )}
            </div>
            <div className="mt-6 flex flex-wrap gap-4">
              <a
                href={`mailto:joshboepple@anchortech.org?subject=${encodeURIComponent("Package Finder: " + result.name)}`}
                className="rounded-md bg-accent px-6 py-3 font-semibold text-white transition hover:opacity-90"
              >
                Start with this package
              </a>
              <Link
                href="/pricing"
                className="rounded-md border-2 border-primary px-6 py-3 font-semibold text-primary transition hover:bg-primary hover:text-white"
              >
                See all pricing
              </Link>
            </div>
          </div>
          <button onClick={restart} className="mt-5 text-sm font-semibold text-primary underline">
            Start the finder over
          </button>
        </div>
      )}
    </div>
  );
}
