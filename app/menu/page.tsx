import type { Metadata } from "next";
import Image from "next/image";
import { products } from "@/lib/siteData";

export const metadata: Metadata = {
  title: "Menu | Parliament Chai",

  description:
    "Explore the Parliament Chai menu featuring kulhad chai, black tea, snacks, vada pav, sandwiches, coffee, and more.",

  alternates: {
    canonical: "/menu",
  },

  openGraph: {
    title: "Menu | Parliament Chai",
    description:
      "Browse the Parliament Chai menu with premium tea, coffee, snacks and signature items.",
    url: "https://www.parliamentchai.com/menu",
    siteName: "Parliament Chai",
    locale: "en_IN",
    type: "website",
  },

  robots: {
    index: true,
    follow: true,
  },
};
const extras = [
  {
    no: "13",
    name: "Cream Roll",
    note: "Flaky pastry, whipped cream filling.",
  },
  {
    no: "14",
    name: "Pista Biscuit",
    note: "Baked in-house, pistachio studded.",
  },
  {
    no: "15",
    name: "Mathi",
    note: "Crisp, savoury, made for dunking.",
  },
  {
    no: "16",
    name: "Til Makhroom",
    note: "Sesame-topped, lightly sweet.",
  },
];

export default function MenuPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 sm:px-6 py-14 sm:py-20">
      <p className="font-mono text-xs tracking-[0.2em] text-clay mb-3">
        SESSION MENU
      </p>

      <h1 className="font-display text-3xl sm:text-4xl md:text-5xl mb-3">
        The Order Paper
      </h1>

      <p className="text-ink/60 max-w-xl leading-relaxed">
        Every item below is a motion, numbered and open for debate — though
        we'll be honest, the Special Parliament Chai usually wins the vote.
      </p>

      {/* CHAI */}
      <div className="mt-10 sm:mt-12">
        <div className="flex items-center gap-4 mb-6">
          <h2 className="font-display text-2xl whitespace-nowrap">
            Chai &amp; Cold Motions
          </h2>
          <div className="rule flex-1" />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
          {products.map((item, i) => (
            <div
              key={item.slug}
              className="bg-cream-deep border border-ink/10 flex flex-col group overflow-hidden"
            >
              <div className="relative w-full aspect-square overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />

                {i === 0 && (
                  <span className="absolute top-2 left-2 bg-gold text-ink font-mono text-[9px] sm:text-[10px] tracking-widest px-2 py-1">
                    SIGNATURE
                  </span>
                )}
              </div>

              <div className="p-3.5 sm:p-4 flex flex-col gap-1.5 flex-1">
                <span className="font-mono text-[10px] text-clay/70">
                  Motion {i + 1}
                </span>

                <h3 className="font-display text-sm sm:text-base leading-snug">
                  {item.name}
                </h3>

                <p className="text-ink/55 text-xs leading-relaxed flex-1 hidden sm:block">
                  {item.tag}
                </p>

                <span className="font-mono text-sm text-ink">
                  {item.price}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* SNACKS */}
      <div className="mt-14 sm:mt-16">
        <div className="flex items-center gap-4 mb-6">
          <h2 className="font-display text-2xl whitespace-nowrap">
            Snacks &amp; Sides
          </h2>
          <div className="rule flex-1" />
        </div>

        <div className="divide-y divide-ink/10 border-y border-ink/10">
          {extras.map((item) => (
            <div
              key={item.no}
              className="flex flex-col sm:flex-row sm:items-start gap-1.5 sm:gap-5 py-5"
            >
              <span className="font-mono text-xs text-clay/70 sm:pt-1 sm:w-16 shrink-0">
                Motion {item.no}
              </span>

              <div className="flex-1">
                <h3 className="font-display text-lg">{item.name}</h3>

                <p className="text-ink/55 text-sm mt-1">
                  {item.note}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <p className="mt-14 font-mono text-xs text-ink/40 text-center">
        — End of Order Paper —
      </p>
    </section>
  );
}