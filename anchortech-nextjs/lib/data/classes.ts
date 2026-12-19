// Technology classes: the topic menu, the shared types, and the pricing
// defaults.
//
// Scheduled classes themselves live in the public.classes table, read
// through lib/data/classes-db.ts; adding a class is adding a row. Each
// row becomes a card on /classes and a detail page at /classes/<slug>
// with its own register form. Registrations are stored in Supabase
// (class_registrations).

export type ClassTopic = {
  title: string;
  blurb: string;
  learn: string[];
};

export const classTopics: ClassTopic[] = [
  {
    title: "Your Phone, Made Simple",
    blurb:
      "The everyday things your phone can do that nobody showed you: settings, apps, photos, messages, and making it behave the way you want.",
    learn: [
      "The settings that matter, in plain language",
      "Sending photos and messages without the struggle",
      "Making text bigger and your phone easier to read",
    ],
  },
  {
    title: "Staying Safe Online",
    blurb:
      "Learn to spot scams before they cost you: fake emails and texts, phone scams, strong passwords, and what to do when something looks off. No experience needed.",
    learn: [
      "The 5 signs of a scam message",
      "Passwords that actually protect you",
      "What to do if you already clicked",
    ],
  },
  {
    title: "Everyday AI Tips and Tricks",
    blurb:
      "What AI tools like ChatGPT actually do, shown on real everyday tasks: writing a letter, planning a trip, understanding a bill, and asking better questions.",
    learn: [
      "What AI is good at, and what to never trust it with",
      "Asking questions that get useful answers",
      "Trying it yourself, guided, on your own phone",
    ],
  },
  {
    title: "How Websites Work: A First Look at Coding",
    blurb:
      "A friendly first look behind the screen: what a website is made of, how the pages you visit every day are built, and a small taste of writing real code yourself.",
    learn: [
      "The three building blocks of every web page",
      "How a site gets from a computer to your phone",
      "Writing your first lines of HTML, guided",
    ],
  },
];

export type ScheduledClass = {
  slug: string;
  title: string;
  description: string;
  learn: string[];
  venue: string;
  room?: string;
  address: string;
  // ISO date (YYYY-MM-DD) plus display labels, so nothing formats wrong.
  dateISO: string;
  dateLabel: string;
  timeLabel: string;
  capacity: number;
  // Per-center pricing overrides. Most classes use the standard rate
  // and the shared payment link; a center with its own agreed price
  // (Belle Johnston, $5) sets both fields on its class entries.
  priceLabel?: string;
  paymentLink?: string;
};

// Booked classes live in the public.classes table. Read them with
// getScheduledClasses / getScheduledClass in lib/data/classes-db.ts.

export function directionsUrl(c: ScheduledClass) {
  const q = encodeURIComponent(`${c.venue}, ${c.address}`);
  return `https://www.google.com/maps/search/?api=1&query=${q}`;
}

// The standard class price and the shared Stripe payment link. Each row
// in the classes table carries its own priceLabel and paymentLink (the
// standard ones below, or a center's own, like Belle Johnston at $5);
// these constants remain as the fallback for the payment reminder route
// when a registration's class has passed or been cancelled. The old
// STRIPE_CLASS_PAYMENT_LINK env var is retired and can be deleted in
// Netlify.
export const CLASS_PRICE_LABEL = "$10";
export const DEFAULT_CLASS_PAYMENT_LINK =
  "https://buy.stripe.com/14A5kF5Xb4Q1gHF25N2Ji0n";

export function classPriceLabel(cls: ScheduledClass) {
  return cls.priceLabel ?? CLASS_PRICE_LABEL;
}

export function classPaymentLink(cls: ScheduledClass) {
  return cls.paymentLink ?? DEFAULT_CLASS_PAYMENT_LINK;
}
