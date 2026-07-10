import type { Metadata } from "next";
import { WhatsAppIcon, PhoneIcon, MapPinIcon } from "@/components/icons";
import { brand, mapQuery } from "@/lib/siteData";

export const metadata: Metadata = {
  title: "Committee Room (Contact) — Parliament Chai",
};

export default function ContactPage() {
  return (
    <section className="mx-auto max-w-5xl px-4 sm:px-6 py-14 sm:py-20">
      <p className="font-mono text-xs tracking-[0.2em] text-clay mb-3">GET IN TOUCH</p>
      <h1 className="font-display text-3xl sm:text-4xl md:text-5xl mb-4">The Committee Room</h1>
      <p className="text-ink/60 max-w-xl leading-relaxed">
        Questions, franchise queries, or just want to say the chai was good —
        this is the room for it.
      </p>

      <div className="mt-10 sm:mt-12 grid md:grid-cols-2 gap-10 sm:gap-12">
        <div className="space-y-8">
          <div>
            <p className="font-mono text-xs tracking-[0.2em] text-gold-soft bg-ink inline-flex items-center gap-2 px-2 py-1 mb-3">
              <MapPinIcon className="w-3.5 h-3.5" />
              {brand.shop.label.toUpperCase()}
            </p>
            <address className="not-italic text-lg font-display leading-snug">
              {brand.shop.lines.map((l) => (
                <span key={l} className="block">{l}</span>
              ))}
            </address>
          </div>

          <div className="rule" />

          <div>
            <p className="font-mono text-xs tracking-[0.2em] text-gold-soft bg-ink inline-flex items-center gap-2 px-2 py-1 mb-3">
              <MapPinIcon className="w-3.5 h-3.5" />
              {brand.headOffice.label.toUpperCase()}
            </p>
            <address className="not-italic text-lg font-display leading-snug">
              {brand.headOffice.lines.map((l) => (
                <span key={l} className="block">{l}</span>
              ))}
            </address>
          </div>

          <div className="rule" />

          <div>
            <p className="font-mono text-xs tracking-[0.2em] text-clay mb-3">CONTACT</p>
            <ul className="space-y-2 text-ink/80">
              {brand.phones.map((phone) => (
                <li key={phone} className="flex items-center gap-2">
                  <PhoneIcon className="w-4 h-4 text-clay shrink-0" />
                  <a href={`tel:${phone.replace(/\s/g, "")}`} className="hover:text-clay">
                    {phone}
                  </a>
                </li>
              ))}
              <li className="flex items-center gap-2">
                <WhatsAppIcon className="w-4 h-4 text-clay shrink-0" />
                <a
                  href={`https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(
                    "Hi Parliament Chai! I'd like to know more."
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-clay"
                >
                  Chat on WhatsApp
                </a>
              </li>
              <li>Email: <a href={`mailto:${brand.email}`} className="hover:text-clay">{brand.email}</a></li>
            </ul>
          </div>

          <div className="rule" />

          <div>
            <p className="font-mono text-xs tracking-[0.2em] text-clay mb-3">SESSION HOURS</p>
            <p className="text-ink/80">{brand.hours}</p>
          </div>
        </div>

        <div className="flex flex-col">
          <div className="border border-ink/10 aspect-[4/3] w-full">
            <iframe
              title="Map to Parliament Chai, Chakan, Pune"
              src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
              className="w-full h-full"
              loading="lazy"
              style={{ border: 0 }}
            />
          </div>
          <p className="font-mono text-xs text-ink/40 mt-2">
            Swap this for a pinned Google Maps embed link (Share → Embed a
            map) once you have the exact location saved.
          </p>
        </div>
      </div>

      {/* SIMPLE CONTACT FORM */}
      <div className="mt-14 sm:mt-16 bg-cream-deep p-6 sm:p-8 md:p-12">
        <p className="font-mono text-xs tracking-[0.2em] text-clay mb-3">SEND A NOTE</p>
        <h2 className="font-display text-2xl mb-6">Raise it with the house</h2>
        <form className="grid sm:grid-cols-2 gap-5">
          <label className="flex flex-col gap-2 text-sm">
            Name
            <input
              type="text"
              name="name"
              className="bg-cream border border-ink/15 px-4 py-3 focus:outline-none focus:border-gold"
            />
          </label>
          <label className="flex flex-col gap-2 text-sm">
            Phone or email
            <input
              type="text"
              name="contact"
              className="bg-cream border border-ink/15 px-4 py-3 focus:outline-none focus:border-gold"
            />
          </label>
          <label className="flex flex-col gap-2 text-sm sm:col-span-2">
            Message
            <textarea
              name="message"
              rows={4}
              className="bg-cream border border-ink/15 px-4 py-3 focus:outline-none focus:border-gold resize-none"
            />
          </label>
          <button
            type="submit"
            className="sm:col-span-2 justify-self-start bg-ink text-cream font-mono text-sm tracking-wide px-7 py-3.5 hover:bg-ink-soft transition-colors"
          >
            Send message
          </button>
          <p className="sm:col-span-2 font-mono text-xs text-ink/40">
            Not yet wired to an inbox — connect a form service (e.g. Formspree)
            when you&apos;re ready to go live.
          </p>
        </form>
      </div>
    </section>
  );
}
