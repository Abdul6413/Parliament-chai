import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Gallery | Parliament Chai",
  description:
    "Explore the Parliament Chai gallery featuring our premium tea, café interiors, tea stalls, kulhad chai, and customer experience.",
  alternates: {
    canonical: "/gallery",
  },
  openGraph: {
    title: "Gallery | Parliament Chai",
    description:
      "Explore the Parliament Chai gallery featuring our premium tea and café experience.",
    url: "https://www.parliamentchai.com/gallery",
    siteName: "Parliament Chai",
    locale: "en_IN",
    type: "website",
  },
};

const realPhotos = [
  {
    src: "/images/gallery/interior.jpg",
    title: "Parliament Chai Interior",
    note: "Premium Café Interior",
  },
  {
    src: "/images/gallery/stall.jpg",
    title: "Parliament Chai Tea Stall",
    note: "Premium Indian Tea",
  },
];

export default function GalleryPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 sm:px-6 py-14 sm:py-20">
      <p className="font-mono text-xs tracking-[0.2em] text-clay mb-3">
        FROM THE HOUSE
      </p>

      <h1 className="font-display text-3xl sm:text-4xl md:text-5xl mb-4">
        Gallery
      </h1>

      <p className="text-ink/60 max-w-xl leading-relaxed mb-10">
        Explore our Parliament Chai outlets and premium tea experience.
      </p>

      <div className="grid sm:grid-cols-2 gap-6 sm:gap-8">
        {realPhotos.map((photo) => (
          <figure key={photo.title} className="group">
            <div className="relative w-full h-72 overflow-hidden rounded-xl">
              <Image
                src={photo.src}
                alt={photo.title}
                fill
                sizes="(max-width:768px) 100vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>

            <figcaption className="mt-4 flex items-center justify-between">
              <span className="font-display text-xl">
                {photo.title}
              </span>

              <span className="font-mono text-xs text-ink/50">
                {photo.note}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}