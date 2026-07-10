import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { WhatsAppIcon, PhoneIcon } from "@/components/icons";
import {
  brand,
  franchisePackages,
  franchiseCoverage,
  profitTable,
} from "@/lib/siteData";

export const metadata: Metadata = {
  title: "Join the House (Franchise) — Parliament Chai",
};

const reasons = [
  {
    no: "01",
    title: "A name people stop for",
    body: "The \"Parliament\" name and order-paper menu do the marketing for you — it's a shop people photograph before they've even ordered.",
  },
  {
    no: "02",
    title: "Ready-to-start setup",
    body: "Every package ships with the counter, boards, cookware and branding you need — no separate vendor hunting.",
  },
  {
    no: "03",
    title: "5-day training program",
    body: "A company trainer covers the house recipe, brewing SOPs, and counter operations before you open.",
  },
  {
    no: "04",
    title: "A brand already at scale",
    body: `Parliament Chai runs ${franchiseCoverage.outlets} outlets across ${franchiseCoverage.states.length}+ states — you're joining a proven system, not starting from zero.`,
  },
];

export default function FranchisePage() {
  return (
    <>
      <section className="bg-ink text-cream">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 py-14 sm:py-20">
          <p className="font-mono text-xs tracking-[0.2em] text-gold/80 mb-3">
            FOR ASPIRING MEMBERS
          </p>
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl mb-4">Join the House</h1>
          <p className="text-cream/70 max-w-xl leading-relaxed">
            We&apos;re inviting franchise partners to open Parliament Chai
            counters across India. Low investment, full training, and a
            brand people already recognise.
          </p>
          <div className="mt-8 flex flex-wrap gap-8">
            <div>
              <p className="font-mono text-3xl text-gold">{franchiseCoverage.outlets}</p>
              <p className="font-mono text-xs text-cream/50 mt-1">Outlets nationwide</p>
            </div>
            <div>
              <p className="font-mono text-3xl text-gold">{franchiseCoverage.states.length}+</p>
              <p className="font-mono text-xs text-cream/50 mt-1">
                {franchiseCoverage.states.join(" · ")}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 sm:px-6 py-14 sm:py-16">
        <div className="grid sm:grid-cols-2 gap-px bg-ink/10 mb-16">
          {reasons.map((r) => (
            <div key={r.no} className="bg-cream p-6 sm:p-8">
              <span className="font-mono text-xs text-clay">{r.no}</span>
              <h3 className="font-display text-xl mt-3 mb-2">{r.title}</h3>
              <p className="text-ink/60 text-sm leading-relaxed">{r.body}</p>
            </div>
          ))}
        </div>

        {/* PACKAGES */}
        <div className="mb-6">
          <p className="font-mono text-xs tracking-[0.2em] text-clay mb-3">FRANCHISE PACKAGES</p>
          <h2 className="font-display text-2xl sm:text-3xl">Pick the setup that fits</h2>
        </div>
        <div className="grid sm:grid-cols-2 gap-6 mb-16">
          {franchisePackages.map((pkg) => (
            <div key={pkg.name} className="border border-ink/10 p-6 sm:p-8 flex flex-col">
              <p className="font-mono text-xs tracking-[0.2em] text-clay">{pkg.name.toUpperCase()}</p>
              <p className="font-display text-3xl sm:text-4xl mt-2">{pkg.investment}</p>
              {pkg.note && <p className="font-mono text-xs text-ink/45 mt-1">{pkg.note}</p>}
              <ul className="mt-5 space-y-2.5 text-sm text-ink/70 leading-relaxed flex-1">
                {pkg.highlights.map((h) => (
                  <li key={h} className="flex gap-2">
                    <span className="text-gold shrink-0">—</span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* PROFIT MARGIN */}
        <div className="mb-16">
          <p className="font-mono text-xs tracking-[0.2em] text-clay mb-3">THE MATH</p>
          <h2 className="font-display text-2xl sm:text-3xl mb-2">50–60% margin, cup by cup</h2>
          <p className="text-ink/60 text-sm leading-relaxed max-w-lg mb-6">
            A ₹15 cup of chai costs roughly ₹7 to make — around ₹8 profit per
            cup before other overheads.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-ink/10">
            {profitTable.map((row) => (
              <div key={row.cups} className="bg-cream-deep p-5 text-center">
                <p className="font-mono text-xl sm:text-2xl text-ink">{row.profit}</p>
                <p className="font-mono text-xs text-ink/50 mt-1">{row.cups}</p>
              </div>
            ))}
          </div>
        </div>

        {/* TEAM TEASER */}
        <div className="mb-16 bg-cream-deep p-6 sm:p-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <p className="font-mono text-xs tracking-[0.2em] text-clay mb-2">SUPPORT ON THE GROUND</p>
            <h2 className="font-display text-2xl">A regional manager, not a call centre</h2>
            <p className="text-ink/60 text-sm leading-relaxed mt-2 max-w-md">
              Every franchise partner gets a named regional contact — meet the
              people behind Parliament Chai&apos;s head office and regional teams.
            </p>
          </div>
          <Link
            href="/team"
            className="shrink-0 bg-ink text-cream font-mono text-sm tracking-wide px-6 py-3.5 hover:bg-ink-soft transition-colors"
          >
            Meet the Team →
          </Link>
        </div>

        {/* CONTACT CTA */}
        <div className="bg-cream-deep p-6 sm:p-8 md:p-12">
          <p className="font-mono text-xs tracking-[0.2em] text-clay mb-3">FRANCHISE INQUIRY</p>
          <h2 className="font-display text-2xl mb-3">Table your motion to join</h2>
          <p className="text-ink/60 text-sm leading-relaxed max-w-lg mb-6">
            Call or WhatsApp us directly — our team will walk you through
            packages, coverage area, and next steps.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href={`https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(
                "Hi Parliament Chai! I'm interested in a franchise."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#25D366] text-ink font-mono text-sm tracking-wide px-6 py-3.5 hover:brightness-95 transition"
            >
              <WhatsAppIcon className="w-4 h-4" />
              WhatsApp Us
            </a>
            {brand.phones.map((phone) => (
              <a
                key={phone}
                href={`tel:${phone.replace(/\s/g, "")}`}
                className="inline-flex items-center gap-2 bg-ink text-cream font-mono text-sm tracking-wide px-6 py-3.5 hover:bg-ink-soft transition-colors"
              >
                <PhoneIcon className="w-4 h-4" />
                {phone}
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
