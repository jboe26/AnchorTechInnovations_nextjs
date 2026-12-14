// Gift options for /gift. Prices are the real service prices: tech help
// starts at $50 an hour (a la carte), a class seat is the standard $10
// per-attendee price after the free first class, AnchorCare is $49/mo.
export type GiftOption = {
  id: string;
  group: string;
  name: string;
  priceCents: number;
  priceLabel: string;
  blurb: string;
  redeemLine: string;
};

export const giftOptions: GiftOption[] = [
  {
    id: "tech-help-1",
    group: "Tech help",
    name: "An hour of tech help",
    priceCents: 5000,
    priceLabel: "$50",
    blurb:
      "One hour of one-on-one help with whatever is bugging them: a phone, a laptop, email, passwords, a smart TV. In person locally or by video call.",
    redeemLine: "Good for one hour of one-on-one tech help with Josh Boepple at AnchorTech Innovations.",
  },
  {
    id: "tech-help-2",
    group: "Tech help",
    name: "Two hours of tech help",
    priceCents: 10000,
    priceLabel: "$100",
    blurb:
      "Two hours, usable in one visit or split across two. Good for a bigger cleanup: a new device set up right, accounts sorted, files organized.",
    redeemLine: "Good for two hours of one-on-one tech help with Josh Boepple at AnchorTech Innovations, in one visit or split across two.",
  },
  {
    id: "device-setup",
    group: "Tech help",
    name: "New device setup",
    priceCents: 5000,
    priceLabel: "$50",
    blurb:
      "For the new phone, tablet, or laptop still sitting in its box. Set up right from the start: accounts, apps, photos moved over, old device wiped if they want.",
    redeemLine: "Good for one new device setup with Josh Boepple at AnchorTech Innovations: accounts, apps, and your things moved over.",
  },
  {
    id: "password-cleanup",
    group: "Tech help",
    name: "Password and security cleanup",
    priceCents: 5000,
    priceLabel: "$50",
    blurb:
      "An hour spent on the mess everyone has: too many passwords, half of them reused. A password manager set up, the important accounts secured, a simple system to keep.",
    redeemLine: "Good for one password and security cleanup session with Josh Boepple at AnchorTech Innovations.",
  },
  {
    id: "parent-bundle",
    group: "Tech help",
    name: "The parent bundle",
    priceCents: 10000,
    priceLabel: "$100",
    blurb:
      "Two hours of help, plus a plain written cheat sheet of everything we set up, so they are not stuck the next time it happens. Made for moms and dads.",
    redeemLine: "Good for two hours of one-on-one tech help with Josh Boepple at AnchorTech Innovations, plus a written cheat sheet of what was set up.",
  },
  {
    id: "class-seat",
    group: "Classes and lessons",
    name: "A seat in a tech class",
    priceCents: 1000,
    priceLabel: "$10",
    blurb:
      "A seat in any AnchorTech class after their free first one. Plain-language, small group, bring your own device and your questions.",
    redeemLine: "Good for one seat in any AnchorTech class, after your free first class.",
  },
  {
    id: "private-lesson",
    group: "Classes and lessons",
    name: "A private lesson",
    priceCents: 5000,
    priceLabel: "$50",
    blurb:
      "A class of one. Their topic, their device, their pace, one full hour. For someone who would never sit in a group class but still wants to learn.",
    redeemLine: "Good for one private one-hour lesson with Josh Boepple at AnchorTech Innovations, on a topic of your choice.",
  },
  {
    id: "anchorcare-month",
    group: "For a business",
    name: "A month of AnchorCare",
    priceCents: 4900,
    priceLabel: "$49",
    blurb:
      "For someone with a website that needs looking after: a month of AnchorCare, with updates, backups, security checks, and small edits handled. Any website, not just ones I built.",
    redeemLine: "Good for one month of AnchorCare for one website: updates, backups, security and performance checks, and unlimited small edits.",
  },
  {
    id: "custom-amount",
    group: "Money toward anything",
    name: "Money toward anything",
    priceCents: 0,
    priceLabel: "You pick",
    blurb:
      "A gift card in the amount you choose, good toward anything at AnchorTech: a website build, a care plan, classes, or tech help. For when you do not know exactly what they need.",
    redeemLine: "Good toward any AnchorTech Innovations service, up to the amount on this gift. Whatever is left stays on the code until it is used.",
  },
];

// The amounts a buyer may pick for the custom-amount gift.
export const customAmounts = [
  { cents: 2500, label: "$25" },
  { cents: 5000, label: "$50" },
  { cents: 10000, label: "$100" },
];

export function getGiftOption(id: string): GiftOption | undefined {
  return giftOptions.find((g) => g.id === id);
}
