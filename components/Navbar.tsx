"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { PhoneIcon, MenuIcon, CloseIcon } from "./icons";
import { brand } from "@/lib/siteData";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/franchise", label: "Franchise" },
  { href: "/menu", label: "Our Products" },
  { href: "/team", label: "The Team" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact Us" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const primaryPhone = brand.phones[0].replace(/\s/g, "");

  return (
    <header className="sticky top-0 z-50 px-3 sm:px-5 pt-3 sm:pt-4">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-center justify-between gap-3 bg-ink/95 backdrop-blur-md ring-1 ring-gold/20 rounded-full pl-2.5 pr-2.5 sm:pl-3 sm:pr-3 py-2 sm:py-2.5 shadow-[0_8px_30px_rgba(0,0,0,0.35)]">
          <Link href="/" className="flex items-center gap-2.5 shrink-0" onClick={() => setOpen(false)}>
            <span className="relative w-10 h-10 sm:w-12 sm:h-12 rounded-full overflow-hidden ring-1 ring-gold/40 shrink-0">
              <Image
                src="/images/brand/logo.jpeg"
                alt="Parliament Chai logo"
                fill
                sizes="48px"
                className="object-cover"
                priority
              />
            </span>
            <span className="hidden sm:flex flex-col leading-none">
              <span className="font-display text-lg tracking-tight text-cream">Parliament Chai</span>
              <span className="font-mono text-[9px] tracking-[0.18em] text-gold-soft/80 mt-1">
                {brand.stats.states} STATES · {brand.stats.outlets} OUTLETS
              </span>
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-1 font-mono text-xs tracking-wide">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="px-3.5 py-2 rounded-full text-cream/85 hover:text-gold hover:bg-cream/5 transition-colors whitespace-nowrap"
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-2 shrink-0">
            <a
              href={`tel:${primaryPhone}`}
              aria-label="Call Parliament Chai"
              className="flex items-center justify-center w-9 h-9 rounded-full text-cream/80 hover:text-gold hover:bg-cream/5 transition-colors"
            >
              <PhoneIcon className="w-4 h-4" />
            </a>
            <Link
              href="/franchise"
              className="bg-gold text-ink font-mono text-xs tracking-wide px-5 py-2.5 rounded-full hover:bg-gold-soft transition-colors whitespace-nowrap"
            >
              Be a Franchise
            </Link>
          </div>

          {/* mobile menu toggle */}
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
            className="lg:hidden p-2 text-cream shrink-0"
          >
            {open ? <CloseIcon className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
          </button>
        </div>

        {/* mobile menu panel */}
        {open && (
          <div className="lg:hidden mt-2 bg-ink/95 backdrop-blur-md ring-1 ring-gold/20 rounded-3xl overflow-hidden shadow-[0_8px_30px_rgba(0,0,0,0.35)]">
            <nav className="flex flex-col font-mono text-sm">
              {links.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="px-5 py-3.5 border-b border-cream/5 text-cream/90 active:bg-cream/5"
                >
                  {l.label}
                </Link>
              ))}
            </nav>
            <div className="flex gap-3 px-5 py-4">
              <a
                href={`tel:${primaryPhone}`}
                className="flex-1 flex items-center justify-center gap-2 border border-cream/20 text-cream font-mono text-xs tracking-wide px-4 py-3 rounded-full"
              >
                <PhoneIcon className="w-4 h-4" />
                Call Now
              </a>
              <Link
                href="/franchise"
                onClick={() => setOpen(false)}
                className="flex-1 flex items-center justify-center gap-2 bg-gold text-ink font-mono text-xs tracking-wide px-4 py-3 rounded-full"
              >
                Be a Franchise
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
