"use client";

import { useState } from "react";

type Check = {
  label: string;
  ok: boolean;
  detail: string;
  points: number;
  max: number;
};

type Report = {
  url: string;
  score: number;
  checks: Check[];
};

export default function CheckupTool() {
  const [url, setUrl] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [report, setReport] = useState<Report | null>(null);

  async function run(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    setReport(null);
    try {
      const res = await fetch("/api/checkup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Something went wrong. Try again.");
      } else {
        setReport(data as Report);
      }
    } catch {
      setError("The checkup could not run. Try again in a moment.");
    } finally {
      setBusy(false);
    }
  }

  const fixes = report ? report.checks.filter((c) => !c.ok).length : 0;

  return (
    <div>
      <form onSubmit={run} className="flex flex-col gap-3 sm:flex-row">
        <input
          type="text"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="yourbusiness.com"
          aria-label="Your website address"
          className="w-full rounded-md border-2 border-muted/40 bg-white px-4 py-3 text-base text-text placeholder:text-text/40 focus:border-primary focus:outline-none"
        />
        <button
          type="submit"
          disabled={busy || !url.trim()}
          className="rounded-md bg-accent px-6 py-3 font-semibold whitespace-nowrap text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {busy ? "Checking..." : "Run checkup"}
        </button>
      </form>

      {error && (
        <p className="mt-4 rounded-md bg-red-50 px-4 py-3 text-sm font-medium text-red-800">
          {error}
        </p>
      )}

      {report && (
        <div className="mt-10">
          <div className="flex flex-wrap items-center gap-6">
            <div className="flex h-28 w-28 flex-none items-center justify-center rounded-full border-[10px] border-accent text-3xl font-extrabold">
              {report.score}
            </div>
            <div>
              <h2 className="text-2xl font-extrabold tracking-tight">
                {report.score >= 85
                  ? "In good shape"
                  : report.score >= 60
                    ? "Mostly healthy, a few fixes"
                    : "Needs real attention"}
              </h2>
              <p className="mt-1 text-text/70">
                Checked just now: {report.url}
                {fixes > 0
                  ? ` ${fixes} ${fixes === 1 ? "thing" : "things"} worth fixing below.`
                  : " Nothing on the list needs fixing."}
              </p>
            </div>
          </div>

          <ul className="mt-8 divide-y divide-muted/20 border-y border-muted/20">
            {report.checks.map((c) => (
              <li key={c.label} className="flex items-start justify-between gap-6 py-4">
                <div>
                  <p className="font-semibold">{c.label}</p>
                  <p className="mt-1 text-sm leading-relaxed text-text/70">{c.detail}</p>
                </div>
                <span
                  className={
                    c.ok
                      ? "flex-none rounded-full bg-green-100 px-3 py-1 text-xs font-bold text-green-800"
                      : "flex-none rounded-full bg-red-100 px-3 py-1 text-xs font-bold text-red-800"
                  }
                >
                  {c.ok ? "GOOD" : "FIX"}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-8 rounded-xl bg-surface-dark px-6 py-6 text-surface sm:px-8">
            <p className="text-lg font-bold">Want me to walk through the fixes?</p>
            <p className="mt-1 text-surface/80">
              Send me the address and I will tell you plainly what each fix takes.
            </p>
            <a
              href="mailto:joshboepple@anchortech.org"
              className="mt-4 inline-block rounded-md bg-accent px-6 py-3 font-semibold text-white transition hover:opacity-90"
            >
              Get a free quote
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
