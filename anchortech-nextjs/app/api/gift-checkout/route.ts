import { NextRequest, NextResponse } from "next/server";
import crypto from "node:crypto";
import { stripe } from "@/lib/stripe";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { getGiftOption, customAmounts } from "@/lib/data/gifts";

// Gift Card checkout: records the gift as pending, then opens a Stripe
// Checkout session. The Stripe webhook marks it paid and sends the gift
// email to the recipient. The gift code is generated here, before payment,
// so it can ride along in the session metadata.
function makeCode(): string {
  return "ATG-" + crypto.randomBytes(3).toString("hex").toUpperCase();
}

const emailLooksValid = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "That request did not come through. Try again." }, { status: 400 });
  }

  const gift = getGiftOption(String(body.giftId ?? ""));
  const buyerName = String(body.buyerName ?? "").trim();
  const buyerEmail = String(body.buyerEmail ?? "").trim();
  const recipientName = String(body.recipientName ?? "").trim();
  const recipientEmail = String(body.recipientEmail ?? "").trim();
  const note = String(body.note ?? "").trim().slice(0, 400);

  if (!gift) {
    return NextResponse.json({ error: "Pick a gift first." }, { status: 400 });
  }

  // The custom-amount gift carries the buyer's chosen amount; it must be
  // one of the offered amounts, never a number typed freely.
  let amountCents = gift.priceCents;
  let giftName = gift.name;
  if (gift.id === "custom-amount") {
    const chosen = customAmounts.find((a) => a.cents === Number(body.amountCents));
    if (!chosen) {
      return NextResponse.json({ error: "Pick one of the gift amounts." }, { status: 400 });
    }
    amountCents = chosen.cents;
    giftName = `Gift card, ${chosen.label} toward anything`;
  }
  if (!buyerName || !recipientName || !emailLooksValid(buyerEmail) || !emailLooksValid(recipientEmail)) {
    return NextResponse.json(
      { error: "Check the names and emails. Both of you need a valid email for the gift to arrive." },
      { status: 400 }
    );
  }

  const code = makeCode();
  const { data: row, error: insertError } = await supabaseAdmin
    .from("gift_cards")
    .insert({
      code,
      gift_id: gift.id,
      gift_name: giftName,
      amount_cents: amountCents,
      buyer_name: buyerName,
      buyer_email: buyerEmail,
      recipient_name: recipientName,
      recipient_email: recipientEmail,
      note: note || null,
      status: "pending",
    })
    .select()
    .single();

  if (insertError || !row) {
    return NextResponse.json({ error: "The gift could not be recorded. Try again." }, { status: 500 });
  }

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL!;
  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    customer_email: buyerEmail,
    line_items: [
      {
        price_data: {
          currency: "usd",
          product_data: { name: `AnchorTech gift: ${giftName}` },
          unit_amount: amountCents,
        },
        quantity: 1,
      },
    ],
    metadata: { kind: "gift", gift_id: row.id, code },
    success_url: `${siteUrl}/gift/success`,
    cancel_url: `${siteUrl}/gift`,
  });

  await supabaseAdmin
    .from("gift_cards")
    .update({ stripe_session_id: session.id })
    .eq("id", row.id);

  return NextResponse.json({ url: session.url });
}
