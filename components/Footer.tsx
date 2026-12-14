import Link from "next/link";
import Image from "next/image";
import { WhatsAppIcon, PhoneIcon, MapPinIcon } from "./icons";
import { brand } from "@/lib/siteData";

export default function Footer() {
  return (
    <footer className="bg-ink text-cream mt-auto">
      <div className="rule-gold" />
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10 sm:py-14 grid gap-10 grid-cols-1 sm:grid-cols-2 md:grid-cols-4">
        <div className="sm:col-span-2 flex gap-4">
          <span className="relative w-14 h-14 rounded-full overflow-hidden ring-1 ring-gold/40 shrink-0">
            <Image
              src="/images/brand/logo.jpeg"
              alt="Parliament Chai logo"
              fill
              sizes="56px"
              className="object-cover"
            />
          </span>
          <div>
            <p className="font-display text-lg">{brand.name}</p>
            <p className="font-mono text-xs text-cream/60 mt-2 leading-relaxed max-w-xs">
              {brand.tagline}
            </p>
            <p className="font-mono text-[11px] text-gold-soft/80 mt-2">
              {brand.stats.states} States · {brand.stats.outlets} Outlets
            </p>
          </div>
        </div>

        <div>
          <p className="font-mono text-xs tracking-[0.2em] text-gold/80 mb-3">CONTACT</p>
          <ul className="space-y-2 text-sm text-cream/80">
            {brand.phones.map((phone) => (
              <li key={phone} className="flex items-center gap-2">
                <PhoneIcon className="w-3.5 h-3.5 text-gold/70 shrink-0" />
                <a href={`tel:${phone.replace(/\s/g, "")}`} className="hover:text-gold">
                  {phone}
                </a>
              </li>
            ))}
            <li className="flex items-center gap-2">
              <WhatsAppIcon className="w-3.5 h-3.5 text-gold/70 shrink-0" />
              <a
                href={`https://wa.me/${brand.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gold"
              >
                WhatsApp us
              </a>
            </li>
            <li>
              <a href={`mailto:${brand.email}`} className="hover:text-gold">
                {brand.email}
              </a>
            </li>
          </ul>
          <p className="font-mono text-xs text-cream/50 mt-4">{brand.hours}</p>
        </div>

        <div>
          <p className="font-mono text-xs tracking-[0.2em] text-gold/80 mb-3">FIND US</p>
          <div className="flex gap-2 mb-4">
            <MapPinIcon className="w-3.5 h-3.5 text-gold/70 shrink-0 mt-0.5" />
            <address className="not-italic text-sm text-cream/80 leading-relaxed">
              <span className="text-gold-soft/70 text-xs font-mono block mb-0.5">
                {brand.shop.label}
              </span>
              {brand.shop.lines.map((l) => (
                <span key={l} className="block">{l}</span>
              ))}
            </address>
          </div>
          <div className="flex gap-2">
            <MapPinIcon className="w-3.5 h-3.5 text-gold/70 shrink-0 mt-0.5" />
            <address className="not-italic text-sm text-cream/80 leading-relaxed">
              <span className="text-gold-soft/70 text-xs font-mono block mb-0.5">
                {brand.headOffice.label}
              </span>
              {brand.headOffice.lines.map((l) => (
                <span key={l} className="block">{l}</span>
              ))}
            </address>
          </div>
        </div>
      </div>

      <div className="rule opacity-10" />
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-5 flex flex-col sm:flex-row gap-3 justify-between text-xs font-mono text-cream/50">
        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
          <p>© {new Date().getFullYear()} {brand.name}. All rights reserved.</p>
          <p>
            Developed by{" "}
            <a
              href="https://www.webgene.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold-soft/80 hover:text-gold transition-colors"
            >
              WebGene
            </a>
          </p>
        </div>
        <div className="flex flex-wrap gap-x-5 gap-y-2">
          <Link href="/menu" className="hover:text-gold">Order Paper</Link>
          <Link href="/franchise" className="hover:text-gold">Franchise</Link>
          <Link href="/team" className="hover:text-gold">Team</Link>
          <Link href="/about" className="hover:text-gold">About</Link>
          <Link href="/contact" className="hover:text-gold">Contact</Link>
        </div>
      </div>
    </footer>
  );
}
