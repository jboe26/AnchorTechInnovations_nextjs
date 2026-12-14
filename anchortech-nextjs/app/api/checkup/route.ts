import { NextRequest, NextResponse } from "next/server";

// Site Checkup: fetches a visitor's website on the server and runs a small
// set of plain, honest checks against the returned page. Every check is
// something the fetch itself can prove; nothing is guessed.

type Check = {
  label: string;
  ok: boolean;
  detail: string;
  points: number;
  max: number;
};

function normalizeUrl(raw: string): URL | null {
  let value = raw.trim();
  if (!value) return null;
  if (!/^https?:\/\//i.test(value)) value = "https://" + value;
  try {
    const url = new URL(value);
    if (url.protocol !== "http:" && url.protocol !== "https:") return null;
    if (!url.hostname.includes(".")) return null;
    return url;
  } catch {
    return null;
  }
}

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "That request did not come through. Try again." }, { status: 400 });
  }

  const raw = (body as { url?: string })?.url ?? "";
  const url = normalizeUrl(raw);
  if (!url) {
    return NextResponse.json(
      { error: "That does not look like a website address. Check it and try again." },
      { status: 400 }
    );
  }

  const started = Date.now();
  let html = "";
  let status = 0;
  let finalUrl = url.toString();
  let isHttps = url.protocol === "https:";
  try {
    const res = await fetch(url.toString(), {
      redirect: "follow",
      signal: AbortSignal.timeout(12000),
      headers: { "User-Agent": "AnchorTechSiteCheckup/1.0 (+https://anchortech.org/checkup)" },
    });
    status = res.status;
    finalUrl = res.url || finalUrl;
    isHttps = finalUrl.startsWith("https://");
    html = await res.text();
  } catch {
    return NextResponse.json({
      url: url.toString(),
      score: 0,
      checks: [
        {
          label: "Your site answers at all",
          ok: false,
          detail:
            "The site did not answer within 12 seconds. If the address is right, the site is down or something is blocking it, and customers are seeing the same thing.",
          points: 0,
          max: 25,
        } as Check,
      ],
    });
  }
  const loadMs = Date.now() - started;

  const checks: Check[] = [];

  checks.push({
    label: "Your site answers at all",
    ok: status >= 200 && status < 400,
    detail:
      status >= 200 && status < 400
        ? "It loaded and answered normally."
        : `It answered with a ${status} response, which usually means a page is missing or the server has a problem.`,
    points: status >= 200 && status < 400 ? 25 : 0,
    max: 25,
  });

  checks.push({
    label: "Secure connection (HTTPS)",
    ok: isHttps,
    detail: isHttps
      ? "Visitors connect securely, and browsers show no warning."
      : "The site is not on a secure connection. Browsers may flag it as not secure, which sends people away.",
    points: isHttps ? 15 : 0,
    max: 15,
  });

  const seconds = loadMs / 1000;
  const speedPoints = loadMs < 1500 ? 20 : loadMs < 3000 ? 12 : loadMs < 6000 ? 5 : 0;
  checks.push({
    label: "How fast the page arrives",
    ok: speedPoints >= 12,
    detail:
      speedPoints >= 12
        ? `The page arrived in about ${seconds.toFixed(1)} seconds. That is a pace people will wait for.`
        : `The page took about ${seconds.toFixed(1)} seconds to arrive. Past about 3 seconds, people start leaving.`,
    points: speedPoints,
    max: 20,
  });

  const hasViewport = /<meta[^>]+name=["']viewport["']/i.test(html);
  checks.push({
    label: "Set up for phones",
    ok: hasViewport,
    detail: hasViewport
      ? "The page tells phones how to lay it out, so it should fit small screens instead of shrinking the desktop page."
      : "The page has no phone layout instruction, so on a phone it likely shows the desktop page shrunk down, hard to read and hard to tap.",
    points: hasViewport ? 15 : 0,
    max: 15,
  });

  const title = html.match(/<title[^>]*>([^<]*)<\/title>/i)?.[1]?.trim() ?? "";
  checks.push({
    label: "Page title in search results",
    ok: title.length > 0,
    detail: title
      ? `Search results will show: "${title.slice(0, 70)}".`
      : "The page has no title, so search results show a bare address instead of your business name.",
    points: title ? 10 : 0,
    max: 10,
  });

  const description =
    html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']*)["']/i)?.[1]?.trim() ??
    html.match(/<meta[^>]+content=["']([^"']*)["'][^>]+name=["']description["']/i)?.[1]?.trim() ??
    "";
  checks.push({
    label: "Short description for search",
    ok: description.length > 0,
    detail: description
      ? "There is a written description search engines can show under your title."
      : "There is no written description, so search engines guess, and the guess is usually a random line from the page.",
    points: description ? 5 : 0,
    max: 5,
  });

  const hasTel = /href=["']tel:/i.test(html);
  checks.push({
    label: "Tap-to-call phone number",
    ok: hasTel,
    detail: hasTel
      ? "There is a tap-to-call number, so a customer on a phone can reach you in one tap."
      : "There is no tap-to-call number. A customer on a phone has to read the number, remember it, and type it in, and many will not bother.",
    points: hasTel ? 10 : 0,
    max: 10,
  });

  const score = checks.reduce((sum, c) => sum + c.points, 0);
  return NextResponse.json({ url: finalUrl, score, checks });
}
