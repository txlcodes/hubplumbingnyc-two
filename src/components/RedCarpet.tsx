import Image from "next/image";
import {
  Sparkles,
  BadgeCheck,
  Clock,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import { redCarpet, site } from "@/lib/site";
import Reveal from "./Reveal";
import TiltCard from "./TiltCard";

const icons: Record<string, LucideIcon> = {
  Sparkles,
  BadgeCheck,
  Clock,
  ShieldCheck,
};

export default function RedCarpet() {
  return (
    <section id="redcarpet" className="relative bg-ink py-24 overflow-hidden">
      {/* subtle gold glow */}
      <div className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-gold-500/10 blur-3xl" />
      <div className="container-x relative grid lg:grid-cols-2 gap-14 items-center">
        {/* Image */}
        <Reveal className="relative">
          <div className="relative aspect-[4/3] overflow-hidden border border-white/10">
            <Image
              src="/images/storefront.png"
              alt="Hub Plumbing's licensed Master Plumber outside the West Village storefront"
              fill
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -left-2 sm:left-8 bg-gold-grad px-7 py-5 shadow-2xl">
            <div className="text-3xl font-extrabold leading-none font-display text-ink">
              The Celebrity
            </div>
            <div className="text-sm font-bold text-ink/80 mt-1">
              Experience™ — as featured in the book
            </div>
          </div>
        </Reveal>

        {/* Text */}
        <div>
          <Reveal>
            <p className="kicker text-gold-400">Why Hub</p>
            <h2 className="mt-3 text-4xl sm:text-5xl text-white">
              We treat your home like a{" "}
              <span className="text-gold-grad">celebrity&apos;s.</span>
            </h2>
            <p className="mt-5 text-lg text-white/70 leading-relaxed">
              {site.tagline}. Hub Plumbing &amp; Mechanical built its reputation on
              one idea — that exceptional service should feel effortless and
              respectful, every single time.
            </p>
          </Reveal>

          <div className="mt-9 grid sm:grid-cols-2 gap-5">
            {redCarpet.map((r, i) => {
              const Icon = icons[r.icon] ?? Sparkles;
              return (
                <Reveal key={r.title} delay={((i % 4) + 1) as 1 | 2 | 3 | 4}>
                  <TiltCard
                    max={7}
                    className="h-full border border-white/10 bg-white/[0.03] p-5 transition-colors hover:border-gold-500/40"
                  >
                    <span className="tilt-layer grid place-items-center h-11 w-11 bg-gold-500/15 text-gold-400">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="tilt-layer-sm mt-4 text-lg text-white">{r.title}</h3>
                    <p className="tilt-layer-sm mt-2 text-sm leading-relaxed text-white/65">
                      {r.desc}
                    </p>
                  </TiltCard>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
