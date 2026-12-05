import Link from "next/link";

type OfferBarProps = {
  href: string;
  label: string;
};

export default function OfferBar({ href, label }: OfferBarProps) {
  return (
    <div className="bg-surface-dark text-surface">
      <p className="mx-auto max-w-6xl px-6 py-2.5 text-center text-sm">
        <span className="font-semibold">Year-end offer:</span> 25% off any
        website build, plus your first year of AnchorCare free. Claim by
        December 31.{" "}
        <Link
          href={href}
          className="font-semibold text-accent-on-dark underline underline-offset-2 transition hover:opacity-80"
        >
          {label}
        </Link>
      </p>
    </div>
  );
}
