
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { franchiseCoverage } from "@/lib/siteData";

export const metadata: Metadata = {
  title: "About | Parliament Chai",
  description:
    "Learn about Parliament Chai, our journey, vision, premium kulhad chai, growing franchise network, and tea culture across India.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About | Parliament Chai",
    description:
      "Discover the story of Parliament Chai, our mission, premium tea experience, and expanding franchise network.",
    url: "https://www.parliamentchai.com/about",
    siteName: "Parliament Chai",
    locale: "en_IN",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const story = [
  {
    no: "01",
    title: "The Preamble",
    body: "Parliament Chai started on a simple idea: the best decisions in any Indian town aren't made in offices, they're made over a kulhad, standing at a counter, mid-argument with a neighbour. We built a brand around that habit.",
  },
  {
    no: "02",
    title: "The House Rule",
    body: 'Every counter runs by the same rule — an "Order Paper" instead of a menu, hand-brewed chai served in clay, and a seat for whoever\'s got something to say. No shortcuts, no compromise on the recipe.',
  },
  {
    no: "03",
    title: "In Session Nationwide",
    body: `From a single counter to ${franchiseCoverage.outlets} outlets across ${franchiseCoverage.states.length}+ states, the same house recipe travels with every franchise partner — trained, branded, and ready to open the floor in their own town.`,
  },
];

const gallery = [
  {
    src: "/images/gallery/aaparliament-chai-inauguration-1.jpeg",
    title: "Parliament Chai Inauguration",
    note: "A special moment from our outlet inauguration.",
  },
  {
    src: "/images/gallery/aparliament-chai-inauguration-2.jpeg",
    title: "Inauguration Celebration",
    note: "Team members and well-wishers at the ribbon ceremony.",
  },
  {
    src: "/images/gallery/inauguration.jpg",
    title: "Inauguration Day",
    note: "Cutting the ribbon on another outlet.",
  },
  {
    src: "/images/gallery/outlet-launch-1.jpg",
    title: "New Session, New Outlet",
    note: "Another town, another opening night.",
  },
  {
    src: "/images/gallery/outlet-launch-2.jpg",
    title: "The House Grows",
    note: "Partners and well-wishers at a launch.",
  },
  {
    src: "/images/gallery/storefront-night.jpg",
    title: "The Storefront",
    note: "Lit up and open for the evening session.",
  },
  {
    src: "/images/gallery/interior.jpg",
    title: "Inside the House",
    note: "Where the debates actually happen.",
  },
  {
    src: "/images/gallery/counter.jpg",
    title: "The Order Paper Counter",
    note: "Every session begins right here.",
  },
  {
    src: "/images/gallery/street-cart.jpg",
    title: "The Street Session",
    note: "Our compact cart format, built for footfall.",
  },
];

export default function AboutPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 sm:px-6 py-14 sm:py-20">
      <p className="font-mono text-xs tracking-[0.2em] text-clay mb-3">
        ABOUT THE HOUSE
      </p>

      <h1 className="font-display text-3xl sm:text-4xl md:text-5xl mb-4">
        About Parliament Chai
      </h1>

      <p className="text-ink/60 max-w-xl leading-relaxed">
        A chai brand run like a house of debate — here&apos;s the story, and a
        look inside a few of our outlets.
      </p>

      <div className="mt-10 sm:mt-12 grid sm:grid-cols-3 gap-px bg-ink/10">
        {story.map((s) => (
          <div key={s.no} className="bg-cream p-6 sm:p-8">
            <span className="font-mono text-xs text-clay">{s.no}</span>
            <h3 className="font-display text-xl mt-3 mb-2">{s.title}</h3>
            <p className="text-ink/65 text-sm leading-relaxed">{s.body}</p>
          </div>
        ))}
      </div>

      <div className="mt-16 sm:mt-20">
        <div className="flex items-end justify-between mb-8 sm:mb-10 flex-wrap gap-4">
          <div>
            <p className="font-mono text-xs tracking-[0.2em] text-clay mb-3">
              FROM THE OUTLETS
            </p>
            <h2 className="font-display text-2xl sm:text-3xl">
              A look inside the house
            </h2>
          </div>

          <Link
            href="/gallery"
            className="font-mono text-sm text-clay hover:text-gold underline underline-offset-4"
          >
            Full gallery →
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {gallery.map((photo) => (
            <figure key={photo.src} className="group">
              <div className="overflow-hidden relative w-full aspect-[4/3]">
                <Image
                  src={photo.src}
                  alt={photo.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>

              <figcaption className="mt-3 flex items-baseline justify-between gap-3">
                <span className="font-display text-base sm:text-lg">
                  {photo.title}
                </span>
                <span className="font-mono text-[11px] text-ink/45 text-right">
                  {photo.note}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      <div className="mt-16 sm:mt-20 bg-cream-deep p-6 sm:p-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <p className="font-mono text-xs tracking-[0.2em] text-clay mb-2">
            JOIN THE HOUSE
          </p>
          <h2 className="font-display text-2xl">
            Want a Parliament Chai in your town?
          </h2>
        </div>

        <Link
          href="/franchise"
          className="shrink-0 bg-ink text-cream font-mono text-sm tracking-wide px-6 py-3.5 hover:bg-ink-soft transition-colors"
        >
          Explore Franchise →
        </Link>
      </div>
    </section>
  );
}
