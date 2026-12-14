"use client";

import { useState } from "react";
import { giftOptions, customAmounts } from "@/lib/data/gifts";

// Gift Card form: pick a gift, say who it is for, pay through Stripe.
// The gift itself is delivered by email after payment clears (the Stripe
// webhook sends it), with the buyer's note included.
export default function GiftTool() {
  const [giftId, setGiftId] = useState(giftOptions[0].id);
  const [customCents, setCustomCents] = useState(customAmounts[1].cents);
  const [buyerName, setBuyerName] = useState("");
  const [buyerEmail, setBuyerEmail] = useState("");
  const [recipientName, setRecipientName] = useState("");
  const [recipientEmail, setRecipientEmail] = useState("");
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const ready =
    buyerName.trim() && buyerEmail.trim() && recipientName.trim() && recipientEmail.trim();

  async function buy(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/gift-checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          giftId,
          amountCents: giftId === "custom-amount" ? customCents : undefined,
          buyerName,
          buyerEmail,
          recipientName,
          recipientEmail,
          note,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.url) {
        setError(data.error ?? "Something went wrong. Try again.");
        setBusy(false);
        return;
      }
      window.location.href = data.url;
    } catch {
      setError("Checkout could not start. Try again in a moment.");
      setBusy(false);
    }
  }

  const inputClass =
    "w-full rounded-md border-2 border-muted/40 bg-white px-4 py-3 text-base text-text placeholder:text-text/40 focus:border-primary focus:outline-none";
  const labelClass = "block text-sm font-bold tracking-wide";

  return (
    <form onSubmit={buy}>
      {[...new Set(giftOptions.map((g) => g.group))].map((group) => (
        <div key={group} className="mb-7">
          <p className="mb-3 font-mono text-sm tracking-wide text-text/60">{group}</p>
          <div className="grid gap-3">
            {giftOptions
              .filter((g) => g.group === group)
              .map((g) => (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => setGiftId(g.id)}
                  aria-pressed={giftId === g.id}
                  className={
                    giftId === g.id
                      ? "rounded-lg border-2 border-primary bg-white px-5 py-4 text-left"
                      : "rounded-lg border-2 border-muted/30 bg-white px-5 py-4 text-left transition hover:border-primary"
                  }
                >
                  <span className="flex items-baseline justify-between gap-3">
                    <span className="font-semibold">{g.name}</span>
                    <span className="text-lg font-extrabold">{g.priceLabel}</span>
                  </span>
                  <span className="mt-1 block text-sm leading-relaxed text-text/70">{g.blurb}</span>
                </button>
              ))}
          </div>
        </div>
      ))}

      {giftId === "custom-amount" && (
        <div className="mb-7 flex gap-3">
          {customAmounts.map((a) => (
            <button
              key={a.cents}
              type="button"
              onClick={() => setCustomCents(a.cents)}
              aria-pressed={customCents === a.cents}
              className={
                customCents === a.cents
                  ? "rounded-lg border-2 border-primary bg-white px-6 py-3 text-lg font-extrabold"
                  : "rounded-lg border-2 border-muted/30 bg-white px-6 py-3 text-lg font-extrabold transition hover:border-primary"
              }
            >
              {a.label}
            </button>
          ))}
        </div>
      )}

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="buyerName">Your name</label>
          <input id="buyerName" className={inputClass} value={buyerName} onChange={(e) => setBuyerName(e.target.value)} placeholder="Jane Smith" />
        </div>
        <div>
          <label className={labelClass} htmlFor="buyerEmail">Your email</label>
          <input id="buyerEmail" type="email" className={inputClass} value={buyerEmail} onChange={(e) => setBuyerEmail(e.target.value)} placeholder="you@example.com" />
        </div>
        <div>
          <label className={labelClass} htmlFor="recipientName">Their name</label>
          <input id="recipientName" className={inputClass} value={recipientName} onChange={(e) => setRecipientName(e.target.value)} placeholder="Mom" />
        </div>
        <div>
          <label className={labelClass} htmlFor="recipientEmail">Their email</label>
          <input id="recipientEmail" type="email" className={inputClass} value={recipientEmail} onChange={(e) => setRecipientEmail(e.target.value)} placeholder="them@example.com" />
        </div>
      </div>

      <div className="mt-5">
        <label className={labelClass} htmlFor="note">A note to go with it (optional)</label>
        <textarea
          id="note"
          className={inputClass}
          rows={3}
          maxLength={400}
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Happy birthday. Josh is patient and explains things plainly. Love, Jane"
        />
      </div>

      {error && (
        <p className="mt-4 rounded-md bg-red-50 px-4 py-3 text-sm font-medium text-red-800">{error}</p>
      )}

      <button
        type="submit"
        disabled={busy || !ready}
        className="mt-6 rounded-md bg-accent px-8 py-3.5 font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {busy ? "Taking you to checkout..." : "Buy this gift"}
      </button>
      <p className="mt-3 text-sm text-text/60">
        Payment runs through Stripe. The gift lands in their inbox once the
        payment clears, with your note and a simple code they give me when
        they are ready to use it. No account, no app, nothing to install.
      </p>
    </form>
  );
}
