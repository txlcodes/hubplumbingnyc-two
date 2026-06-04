import {
  Siren,
  Flame,
  ThermometerSun,
  Droplets,
  ShowerHead,
  Bath,
  Filter,
  ClipboardCheck,
  Wrench,
  ArrowUpRight,
  type LucideIcon,
} from "lucide-react";
import { services, site } from "@/lib/site";
import Reveal from "./Reveal";
import TiltCard from "./TiltCard";

const icons: Record<string, LucideIcon> = {
  Siren,
  Flame,
  ThermometerSun,
  Droplets,
  ShowerHead,
  Bath,
  Filter,
  ClipboardCheck,
  Wrench,
};

export default function Services() {
  return (
    <section id="services" className="py-24 bg-cream">
      <div className="container-x">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="kicker text-gold-600">What We Do</p>
            <h2 className="mt-3 text-4xl sm:text-5xl text-ink">
              Plumbing &amp; heating,{" "}
              <span className="text-gold-grad">done right.</span>
            </h2>
          </div>
          <p className="max-w-md text-ink/60">
            From a dripping faucet to a full remodel or a frozen boiler — no job
            is too big or too small for our licensed team.
          </p>
        </Reveal>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((s, i) => {
            const Icon = icons[s.icon] ?? Wrench;
            return (
              <Reveal key={s.title} delay={((i % 3) + 1) as 1 | 2 | 3}>
                <TiltCard className="group relative h-full bg-white p-8 border border-ink/10 shadow-[0_10px_30px_-16px_rgba(11,11,13,0.25)] transition-colors hover:bg-ink hover:shadow-[0_30px_70px_-24px_rgba(11,11,13,0.6)]">
                  <span className="tilt-layer grid place-items-center h-14 w-14 bg-gold-grad text-ink transition-transform group-hover:scale-110">
                    <Icon className="h-7 w-7" />
                  </span>
                  <h3 className="tilt-layer-sm mt-5 text-xl text-ink group-hover:text-white transition-colors">
                    {s.title}
                  </h3>
                  <p className="tilt-layer-sm mt-2.5 text-[15px] leading-relaxed text-ink/60 group-hover:text-white/70 transition-colors">
                    {s.desc}
                  </p>
                  <ArrowUpRight className="absolute right-6 top-6 h-5 w-5 text-ink/20 group-hover:text-gold-400 transition-colors" />
                </TiltCard>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-10 text-center" delay={1}>
          <a
            href={site.phoneHref}
            className="inline-flex items-center gap-2 text-ink font-bold hover:text-gold-600 transition-colors"
          >
            Not sure what you need? Call {site.phone} — we&apos;ll help.
          </a>
        </Reveal>
      </div>
    </section>
  );
}
