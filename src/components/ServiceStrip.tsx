import { Home, Building2, Siren } from "lucide-react";

const items = [
  { icon: Home, label: "Residential", sub: "Homes & apartments" },
  { icon: Building2, label: "Commercial", sub: "Businesses & buildings" },
  { icon: Siren, label: "24/7 Emergency", sub: "Same-day response" },
];

export default function ServiceStrip() {
  return (
    <section className="relative z-20 -mt-px bg-gold-grad">
      <div className="container-x grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-ink/15">
        {items.map((it) => (
          <a
            key={it.label}
            href="#contact"
            className="group flex items-center gap-4 px-2 py-6 sm:justify-center transition-colors"
          >
            <span className="grid place-items-center h-12 w-12 rounded-full bg-ink text-gold-400 shrink-0 transition-transform group-hover:scale-110">
              <it.icon className="h-6 w-6" />
            </span>
            <span>
              <span className="block text-lg font-extrabold text-ink leading-tight font-display">
                {it.label}
              </span>
              <span className="block text-sm text-ink/70">{it.sub}</span>
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
