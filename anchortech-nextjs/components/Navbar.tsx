"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const linkClass =
    "font-mono text-sm tracking-wide text-surface/80 transition hover:text-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-surface";

  return (
    <nav className="w-full border-b border-white/10 bg-primary text-surface">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-2.5 font-[family-name:var(--font-montserrat)] font-black uppercase tracking-wide text-surface transition hover:opacity-80"
        >
          <Image
            src="/logo-icon-white.png"
            alt=""
            width={28}
            height={28}
            className="h-7 w-7"
          />
          <span>
            Anchor<span className="text-accent-on-dark">Tech</span> Innovations
          </span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8 font-semibold">
          <Link href="/" className={linkClass}>
            Home
          </Link>
          <Link href="/about" className={linkClass}>
            About
          </Link>
          <Link href="/pricing" className={linkClass}>
            Pricing
          </Link>
          <Link href="/classes" className={linkClass}>
            Classes
          </Link>
          <Link href="/products" className={linkClass}>
            Products
          </Link>
          <Link href="/contact" className={linkClass}>
            Contact
          </Link>
        </div>

        {/* Hamburger */}
        <button
          className="md:hidden"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
          aria-expanded={isOpen}
        >
          <span className="block w-6 h-0.5 bg-surface mb-1"></span>
          <span className="block w-6 h-0.5 bg-surface mb-1"></span>
          <span className="block w-6 h-0.5 bg-surface"></span>
        </button>
      </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden flex flex-col items-center gap-4 pb-4">
            <Link href="/" className={linkClass} onClick={() => setIsOpen(false)}>
              Home
            </Link>
            <Link
              href="/about"
              className={linkClass}
              onClick={() => setIsOpen(false)}
            >
              About
            </Link>
            <Link
              href="/pricing"
              className={linkClass}
              onClick={() => setIsOpen(false)}
            >
              Pricing
            </Link>
            <Link
              href="/classes"
              className={linkClass}
              onClick={() => setIsOpen(false)}
            >
              Classes
            </Link>
            <Link
              href="/products"
              className={linkClass}
              onClick={() => setIsOpen(false)}
            >
              Products
            </Link>
            <Link
              href="/contact"
              className={linkClass}
              onClick={() => setIsOpen(false)}
            >
              Contact
            </Link>
          </div>
        )}
      </nav>
  );
}
