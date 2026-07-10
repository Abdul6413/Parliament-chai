import Link from "next/link";
import Image from "next/image";
import { franchiseCoverage, products } from "@/lib/siteData";

const specialities = products.slice(0, 6);

export default function Home() {
  return (
    <>
      {/* HERO — full-bleed photo, centered wordmark */}
      <section className="relative min-h-[600px] sm:min-h-[720px] flex items-center justify-center overflow-hidden">
        <Image
          src="/images/menu/chai.jpg"
          alt="Steaming kulhad of Parliament Chai"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/75 via-ink/50 to-ink/90" />

        <div className="relative z-10 px-4 sm:px-6 text-center">
          <h1 className="font-display text-5xl sm:text-7xl md:text-8xl leading-[1.02] tracking-tight text-cream drop-shadow-[0_0_40px_rgba(212,160,23,0.35)]">
            PARLIAMENT <span className="text-gold">CHAI</span>
          </h1>
          <p className="mt-6 sm:mt-8 font-mono text-sm sm:text-base tracking-[0.25em] text-cream/90">
            CHAI PE CHARCHA, AB PARLIAMENT MEIN
          </p>
          <p className="mt-3 font-mono text-xs sm:text-sm tracking-[0.2em] text-gold-soft/90">
            INDIA&apos;S NO.1 PARLIAMENT CHAI — WHERE QUALITY REIGNS
          </p>

          <div className="mt-9 sm:mt-11 flex flex-wrap justify-center gap-3 sm:gap-4">
            <Link
              href="/franchise"
              className="bg-gold text-ink font-mono text-sm tracking-wide px-7 py-3.5 rounded-full hover:bg-gold-soft transition-colors shadow-[0_0_30px_rgba(212,160,23,0.35)]"
            >
              Be a Franchise
            </Link>
            <Link
              href="/menu"
              className="border border-cream/40 text-cream font-mono text-sm tracking-wide px-7 py-3.5 rounded-full hover:border-gold hover:text-gold transition-colors"
            >
              See the Order Paper
            </Link>
          </div>
        </div>
      </section>

      {/* ABOUT — dark image-overlay, centered copy */}
      <section className="relative overflow-hidden">
        <Image
          src="/images/gallery/counter.jpg"
          alt="Inside a Parliament Chai outlet"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-ink/88" />

        <div className="relative z-10 mx-auto max-w-3xl px-4 sm:px-6 py-16 sm:py-24 text-center">
          <p className="font-mono text-xs tracking-[0.25em] text-clay mb-3">THE PREAMBLE</p>
          <h2 className="font-display text-3xl sm:text-4xl text-gold mb-6">About Parliament Chai</h2>
          <div className="w-16 h-px bg-gold/50 mx-auto mb-8" />
          <p className="text-cream/85 leading-relaxed text-base sm:text-lg">
            Parliament Chai brings the authentic taste of hand-brewed kulhad
            chai, made with real tea leaves and house-ground Indian spices.
          </p>
          <p className="text-cream/85 leading-relaxed text-base sm:text-lg mt-4">
            Inspired by India&apos;s rich tea culture, every counter opens the
            floor for {franchiseCoverage.outlets} outlets across{" "}
            {franchiseCoverage.states.length}+ states — blending tradition,
            quality and consistency into one memorable cup.
          </p>
        </div>
      </section>

      {/* OUR SPECIALITIES */}
      <section className="bg-cream">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-16 sm:py-24 text-center">
          <p className="font-mono text-xs tracking-[0.25em] text-clay mb-3">OUR SPECIALITIES</p>
          <h2 className="font-display text-3xl sm:text-5xl text-gold">OUR PRODUCTS</h2>
          <div className="w-20 h-px bg-gold/50 mx-auto mt-6 mb-14 sm:mb-16" />

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-12 sm:gap-y-16">
            {specialities.map((item) => (
              <div key={item.slug} className="flex flex-col items-center">
                <div className="relative w-28 h-28 sm:w-40 sm:h-40 mb-4 sm:mb-5">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="(max-width: 640px) 112px, 160px"
                    className="object-contain drop-shadow-[0_10px_25px_rgba(28,23,18,0.15)]"
                  />
                </div>
                <h3 className="font-display text-base sm:text-lg text-ink">{item.name}</h3>
              </div>
            ))}
          </div>

          <Link
            href="/menu"
            className="inline-block mt-14 sm:mt-16 bg-gold text-ink font-mono text-sm tracking-wide px-8 py-4 rounded-full hover:bg-gold-soft transition-colors shadow-[0_0_30px_rgba(212,160,23,0.3)]"
          >
            More Products
          </Link>
        </div>
      </section>

      {/* STATS BANNER */}
      <section className="bg-ink text-cream">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10 sm:py-14 grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-8 text-center">
          <div>
            <p className="font-display text-3xl sm:text-4xl text-gold">{franchiseCoverage.outlets}</p>
            <p className="font-mono text-[11px] sm:text-xs text-cream/60 mt-1.5 tracking-wide">OUTLETS</p>
          </div>
          <div>
            <p className="font-display text-3xl sm:text-4xl text-gold">{franchiseCoverage.states.length}+</p>
            <p className="font-mono text-[11px] sm:text-xs text-cream/60 mt-1.5 tracking-wide">STATES</p>
          </div>
          <div>
            <p className="font-display text-3xl sm:text-4xl text-gold">{products.length}+</p>
            <p className="font-mono text-[11px] sm:text-xs text-cream/60 mt-1.5 tracking-wide">MENU ITEMS</p>
          </div>
          <div>
            <p className="font-display text-3xl sm:text-4xl text-gold">50–60%</p>
            <p className="font-mono text-[11px] sm:text-xs text-cream/60 mt-1.5 tracking-wide">PARTNER MARGIN</p>
          </div>
        </div>
      </section>

      {/* FRANCHISE TEASER */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-14 sm:py-20 grid md:grid-cols-2 gap-8 sm:gap-10 items-center">
        <div>
          <p className="font-mono text-xs tracking-[0.2em] text-clay mb-3">FOR ASPIRING MEMBERS</p>
          <h2 className="font-display text-2xl sm:text-3xl leading-snug mb-4">
            Bring Parliament Chai to your own town.
          </h2>
          <p className="text-ink/65 leading-relaxed max-w-md">
            We&apos;re inviting franchise partners across India. Low setup
            cost, full training, and a brand people already stop to read the
            name of.
          </p>
        </div>
        <div className="flex md:justify-end">
          <Link
            href="/franchise"
            className="bg-ink text-cream font-mono text-sm tracking-wide px-7 py-4 rounded-full hover:bg-ink-soft transition-colors"
          >
            Join the House →
          </Link>
        </div>
      </section>
    </>
  );
}
