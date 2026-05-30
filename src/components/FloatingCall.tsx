import { Phone } from "lucide-react";
import { site } from "@/lib/site";

export default function FloatingCall() {
  return (
    <a
      href={site.phoneHref}
      aria-label={`Call ${site.phone}`}
      className="lg:hidden fixed bottom-5 right-5 z-40 flex items-center gap-2 bg-gold-grad px-5 py-4 font-extrabold uppercase tracking-wide text-ink shadow-2xl active:scale-95 transition-transform"
    >
      <Phone className="h-5 w-5" />
      <span className="text-sm">Call Now</span>
    </a>
  );
}
