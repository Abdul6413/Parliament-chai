import type { Metadata } from "next";
import Image from "next/image";
import { PhoneIcon } from "@/components/icons";
import { team } from "@/lib/siteData";

export const metadata: Metadata = {
  title: "The Team — Parliament Chai",
};

export default function TeamPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 sm:px-6 py-14 sm:py-20">
      <p className="font-mono text-xs tracking-[0.2em] text-clay mb-3">THE BENCH</p>
      <h1 className="font-display text-3xl sm:text-4xl md:text-5xl mb-4">The Team</h1>
      <p className="text-ink/60 max-w-xl leading-relaxed">
        The house behind the house — the people running Parliament Chai&apos;s
        head office and regional operations.
      </p>

      <div className="mt-10 sm:mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {team.map((member) => (
          <article
            key={member.slug}
            className="bg-cream-deep border border-ink/10 overflow-hidden flex flex-col"
          >
            <div className="relative w-full aspect-[4/5] bg-ink">
              {member.image ? (
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center bg-ink">
                  <span className="font-display text-5xl text-gold/80">
                    {member.name
                      .replace(/^(Mr\.|Dr\.|Mrs\.|Ms\.)\s*/i, "")
                      .charAt(0)}
                  </span>
                </div>
              )}
            </div>
            <div className="p-5 flex-1 flex flex-col">
              <h3 className="font-display text-lg">{member.name}</h3>
              <p className="font-mono text-[11px] tracking-wide text-clay mt-1">
                {member.role}
              </p>
              <p className="text-ink/65 text-sm leading-relaxed mt-3 flex-1">
                {member.blurb}
              </p>
              {member.phone ? (
                <a
                  href={`tel:${member.phone.replace(/\s/g, "")}`}
                  className="mt-4 inline-flex items-center gap-2 font-mono text-xs text-ink hover:text-clay"
                >
                  <PhoneIcon className="w-3.5 h-3.5" />
                  {member.phone}
                </a>
              ) : (
                <p className="mt-4 font-mono text-xs text-ink/40">
                  Reach via head office contact
                </p>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
