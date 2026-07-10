import type { Metadata } from "next";
import Image from "next/image";
import GalleryArt from "@/components/GalleryArt";

export const metadata: Metadata = {
  title: "Gallery — Parliament Chai",
};

const illustrated: Array<{
  variant: "counter" | "kulhad-stack" | "adda" | "spices";
  title: string;
  note: string;
}> = [
  { variant: "counter", title: "The Chai Counter", note: "Where every session begins." },
  { variant: "kulhad-stack", title: "Kulhad Corner", note: "Fresh clay, every batch." },
  { variant: "adda", title: "Evening Session", note: "The bench fills up after 6 PM." },
  { variant: "spices", title: "The Spice Cabinet", note: "Seven spices, one house blend." },
];

const realPhotos = [
  {
    src: "/images/brand/franchise-stand.jpeg",
    title: "The Parliament Chai Stand",
    note: "Our signature outlet setup.",
  },
  {
    src: "/images/brand/product-grid.jpeg",
    title: "From the Order Paper",
    note: "A look at the house menu.",
  },
];

export default function GalleryPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 sm:px-6 py-14 sm:py-20">
      <p className="font-mono text-xs tracking-[0.2em] text-clay mb-3">FROM THE HOUSE</p>
      <h1 className="font-display text-3xl sm:text-4xl md:text-5xl mb-4">Gallery</h1>
      <p className="text-ink/60 max-w-xl leading-relaxed mb-4">
        A mix of real brand shots and illustrated placeholders. Swap the
        illustrated ones for real photos of your own counter whenever
        you&apos;re ready.
      </p>

      <div className="grid sm:grid-cols-2 gap-6 sm:gap-8 mt-8 sm:mt-10">
        {realPhotos.map((photo) => (
          <figure key={photo.title} className="group">
            <div className="overflow-hidden relative w-full h-64 sm:h-72">
              <Image
                src={photo.src}
                alt={photo.title}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
            <figcaption className="mt-4 flex items-baseline justify-between">
              <span className="font-display text-lg">{photo.title}</span>
              <span className="font-mono text-xs text-ink/45">{photo.note}</span>
            </figcaption>
          </figure>
        ))}
      </div>

      <div className="grid sm:grid-cols-2 gap-6 sm:gap-8 mt-6 sm:mt-8">
        {illustrated.map((item) => (
          <figure key={item.title} className="group">
            <div className="overflow-hidden">
              <GalleryArt
                variant={item.variant}
                className="w-full h-56 sm:h-64 object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
            <figcaption className="mt-4 flex items-baseline justify-between">
              <span className="font-display text-lg">{item.title}</span>
              <span className="font-mono text-xs text-ink/45">{item.note}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
