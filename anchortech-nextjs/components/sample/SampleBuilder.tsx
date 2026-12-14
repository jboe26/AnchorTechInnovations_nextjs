"use client";

import { useState } from "react";

// Instant Sample: five answers and a first sketch of the visitor's
// homepage builds live on the page. It is a sketch, labeled as one; the
// real mockup is still hand-built by Josh after the visitor raises a
// hand. Nothing is saved or sent by this tool.

const PALETTES = [
  { name: "Warm cream", bg: "#faf5ec", ink: "#3d2c22", accent: "#b4662a", card: "#f1e7d6" },
  { name: "Navy and copper", bg: "#f4f6f8", ink: "#1a2e40", accent: "#c57b45", card: "#e4eaf0" },
  { name: "Deep green", bg: "#f3f6f2", ink: "#20301f", accent: "#4c7a45", card: "#e2ebdd" },
  { name: "Charcoal and gold", bg: "#f6f4ef", ink: "#22201d", accent: "#a9821f", card: "#e9e4d6" },
];

const LAYOUTS: Record<
  string,
  { serif: boolean; eyebrow: string; cta: string; cards: [string, string][] }
> = {
  bakery: {
    serif: true,
    eyebrow: "BAKERY AND CAFE",
    cta: "See today's case",
    cards: [
      ["From the oven", "Breads and pastries baked fresh every morning."],
      ["Custom cakes", "Birthdays, weddings, and everything worth celebrating."],
      ["Coffee and a seat", "A quiet corner, a good cup, no rush."],
    ],
  },
  salon: {
    serif: false,
    eyebrow: "SALON AND STUDIO",
    cta: "Book a chair",
    cards: [
      ["Cuts and color", "Consult first, cut second. You leave knowing the plan."],
      ["Book online", "Pick your stylist and your time, right from your phone."],
      ["Products we trust", "The same shelf we use at the chair, to take home."],
    ],
  },
  restaurant: {
    serif: true,
    eyebrow: "KITCHEN AND TABLE",
    cta: "See the menu",
    cards: [
      ["The menu", "Seasonal, written weekly, cooked to order."],
      ["Private tables", "Small rooms for the nights that matter."],
      ["Takeout in 20", "Call ahead and it is hot when you get here."],
    ],
  },
  shop: {
    serif: false,
    eyebrow: "SHOP AND GOODS",
    cta: "Shop the shelves",
    cards: [
      ["New this week", "Small batches, local makers, things you cannot get at a chain."],
      ["Gift wrapping", "Free at the counter, every day."],
      ["Local pickup", "Order online, pick up at the door in an hour."],
    ],
  },
  service: {
    serif: false,
    eyebrow: "HOME SERVICES",
    cta: "Get a free quote",
    cards: [
      ["Upfront pricing", "The price is agreed before the work starts. No surprises."],
      ["Licensed and insured", "Paperwork in order, references on request."],
      ["Same-week service", "Most jobs scheduled within five days."],
    ],
  },
};

const inputClass =
  "w-full rounded-md border-2 border-muted/40 bg-white px-4 py-3 text-base text-text placeholder:text-text/40 focus:border-primary focus:outline-none";
const labelClass =
  "mb-1.5 block font-mono text-xs font-bold tracking-widest text-text/60 uppercase";

const ACTIONS = [
  { value: "visit", label: "Come in and visit", cta: "Come see us" },
  { value: "call", label: "Call us", cta: "Call us today" },
  { value: "book", label: "Book online", cta: "Book online" },
  { value: "order", label: "Order ahead", cta: "Order ahead" },
];

const TYPE_LABELS: Record<string, string> = {
  bakery: "bakery and cafe",
  salon: "salon and studio",
  restaurant: "restaurant",
  shop: "local shop",
  service: "home service business",
};

export default function SampleBuilder() {
  const [name, setName] = useState("");
  const [what, setWhat] = useState("");
  const [town, setTown] = useState("");
  const [type, setType] = useState("bakery");
  const [action, setAction] = useState("visit");
  const [paletteIdx, setPaletteIdx] = useState(0);

  const L = LAYOUTS[type];
  const P = PALETTES[paletteIdx];
  const A = ACTIONS.find((a) => a.value === action) ?? ACTIONS[0];
  const shownName = name.trim() || "Your Business";
  const shownWhat = what.trim() || "What you do, said plainly";
  const shownTown = town.trim() || "Your town";
  const townShort = shownTown.split(",")[0];
  const urlBar = shownName.toLowerCase().replace(/[^a-z0-9]+/g, "") + ".com";

  return (
    <div>
      <div className="grid items-start gap-6 lg:grid-cols-[300px_1fr]">
        <div className="rounded-xl bg-white p-5 shadow-sm">
          <label className={labelClass} htmlFor="sb-name">Business name</label>
          <input id="sb-name" className={inputClass} value={name} onChange={(e) => setName(e.target.value)} placeholder="Magnolia Street Bakery" />
          <label className={`${labelClass} mt-4`} htmlFor="sb-what">What you do</label>
          <input id="sb-what" className={inputClass} value={what} onChange={(e) => setWhat(e.target.value)} placeholder="Fresh bread, cakes, and coffee" />
          <label className={`${labelClass} mt-4`} htmlFor="sb-town">Town</label>
          <input id="sb-town" className={inputClass} value={town} onChange={(e) => setTown(e.target.value)} placeholder="Mount Airy, NC" />
          <label className={`${labelClass} mt-4`} htmlFor="sb-type">Kind of business</label>
          <select id="sb-type" className={inputClass} value={type} onChange={(e) => setType(e.target.value)}>
            <option value="bakery">Bakery / cafe</option>
            <option value="salon">Salon / barber</option>
            <option value="restaurant">Restaurant</option>
            <option value="shop">Shop / boutique</option>
            <option value="service">Home service</option>
          </select>
          <label className={`${labelClass} mt-4`} htmlFor="sb-action">The one thing visitors should do</label>
          <select id="sb-action" className={inputClass} value={action} onChange={(e) => setAction(e.target.value)}>
            {ACTIONS.map((a) => (
              <option key={a.value} value={a.value}>{a.label}</option>
            ))}
          </select>
          <span className={`${labelClass} mt-4`}>Color feel</span>
          <div className="flex gap-2">
            {PALETTES.map((p, i) => (
              <button
                key={p.name}
                type="button"
                title={p.name}
                aria-label={p.name}
                aria-pressed={paletteIdx === i}
                onClick={() => setPaletteIdx(i)}
                className={`h-10 w-10 rounded-lg border-[3px] ${paletteIdx === i ? "border-primary" : "border-transparent"}`}
                style={{ background: `linear-gradient(135deg, ${p.accent} 50%, ${p.bg} 50%)` }}
              />
            ))}
          </div>
          <p className="mt-4 text-[13px] leading-relaxed text-text/60">
            Nothing is saved and nothing is sent. This is a sketch to react
            to, not a finished site.
          </p>
        </div>

        <div>
          <div className="overflow-hidden rounded-xl bg-white shadow-lg">
            <div className="flex items-center gap-2 bg-[#dfe5ea] px-4 py-2 text-[13px] text-text/60">
              <span className="h-2.5 w-2.5 rounded-full bg-[#b7c2cc]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#b7c2cc]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#b7c2cc]" />
              <span className="ml-1">{urlBar}</span>
            </div>
            <div style={{ background: P.bg, color: P.ink, fontFamily: L.serif ? "Georgia, serif" : "Montserrat, Arial, sans-serif" }}>
              <div className="flex items-center justify-between px-7 py-4">
                <span className="text-xl font-extrabold">{shownName}</span>
                <span className="hidden gap-5 text-[13px] tracking-widest opacity-85 sm:flex">
                  <span>HOME</span><span>ABOUT</span><span>MENU</span><span>CONTACT</span>
                </span>
              </div>
              <div className="px-7 pt-10 pb-10 text-center">
                <p className="text-xs font-bold tracking-[3px] uppercase" style={{ color: P.accent }}>
                  {L.eyebrow} · {shownTown.toUpperCase()}
                </p>
                <h2 className="mx-auto mt-3 max-w-xl text-4xl leading-tight font-bold">
                  {shownWhat}, right here in {townShort}.
                </h2>
                <p className="mx-auto mt-3 max-w-md text-[17px] opacity-80">
                  {shownName} is locally owned and glad you found us. Come see
                  what we have today.
                </p>
                <span className="mt-6 inline-block rounded-lg px-6 py-3 font-bold text-white" style={{ background: P.accent }}>
                  {A.cta}
                </span>
              </div>
              <div className="mx-7 mb-9 flex h-36 items-end rounded-[10px] p-5 sm:h-44" style={{ background: `linear-gradient(135deg, ${P.accent} 0%, ${P.card} 130%)` }}>
                <span className="text-sm font-bold tracking-widest text-white/95 uppercase">Your best photo goes here</span>
              </div>
              <div className="grid gap-4 px-7 pb-9 sm:grid-cols-3">
                {L.cards.map(([h, b]) => (
                  <div key={h} className="rounded-[10px] p-5" style={{ background: P.card }}>
                    <h3 className="text-[17px] font-bold">{h}</h3>
                    <p className="mt-1 text-sm leading-relaxed opacity-75">{b}</p>
                  </div>
                ))}
              </div>
              <div className="px-7 pb-10">
                <h3 className="text-2xl font-bold">About {shownName}</h3>
                <p className="mt-2 max-w-2xl leading-relaxed opacity-80">
                  {shownName} is a {TYPE_LABELS[type]} in {shownTown}. {shownWhat} is
                  the short version. The longer version is the people, the
                  care, and the regulars who would not go anywhere else. This
                  is where your story goes, in your words.
                </p>
              </div>
              <div className="flex flex-wrap justify-between gap-2 px-7 py-4 text-sm" style={{ background: P.card }}>
                <span>Your hours go here</span>
                <span>{shownTown}</span>
                <span>Your phone number here</span>
              </div>
            </div>
          </div>

          <div className="mt-6 rounded-xl border-2 border-primary/25 bg-white p-6">
            <h2 className="text-xl font-extrabold tracking-tight">This sketch took seconds. The real one is built by hand.</h2>
            <p className="mt-2 leading-relaxed text-text/70">
              When you ask, I build your sample homepage myself: your real
              photos, your words, your menu or services, laid out properly
              and checked on a phone before you ever see it. The sample is
              free to look at, and there is no obligation attached to it.
              Here is what happens next:
            </p>
            <ol className="mt-3 list-decimal space-y-1 pl-5 leading-relaxed text-text/70">
              <li>You send the email below. It lands with me, not a system.</li>
              <li>I reply within one business day and build the real sample.</li>
              <li>You get a private link to look it over. Like it or not, it costs you nothing.</li>
            </ol>
          </div>
        </div>
      </div>

      <div className="mt-10 rounded-xl bg-surface-dark px-6 py-10 text-center text-surface sm:px-8">
        <p className="text-2xl font-extrabold tracking-tight">Ready when you are.</p>
        <p className="mx-auto mt-2 max-w-xl text-surface/80">
          The sketch above is yours to play with. When you want the real
          sample, hand-built for your business, it starts with one email.
        </p>
        <a
          href={`mailto:joshboepple@anchortech.org?subject=${encodeURIComponent("Build my real sample homepage: " + shownName)}`}
          className="mt-5 inline-block rounded-md bg-accent px-6 py-3 font-semibold text-white transition hover:opacity-90"
        >
          Have me build the real one
        </a>
      </div>
    </div>
  );
}
