"use client";

import { WhatsAppIcon } from "./icons";
import { brand } from "@/lib/siteData";

export default function WhatsAppFloat() {
  return (
    <a
      href={`https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(
        "Hi Parliament Chai! I'd like to know more."
      )}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-ink shadow-[0_6px_20px_rgba(0,0,0,0.35)] transition hover:scale-105"
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  );
}
