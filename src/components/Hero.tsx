import Image from "next/image";
import { Phone, Star, ArrowRight } from "lucide-react";
import { site } from "@/lib/site";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-[100svh] flex items-center overflow-hidden bg-ink"
    >
      {/* Background */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-nyc.jpg"
          alt="New York City skyline at golden hour"
          fill
          priority
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/90 to-ink/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/60" />
      </div>

      {/* Thin gold rule motif */}
      <div className="absolute left-0 top-1/2 hidden lg:block h-px w-24 bg-gold-grad" />

      <div className="container-x relative z-10 pt-40 pb-28 md:pt-44">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 border border-gold-500/40 bg-gold-500/10 px-4 py-1.5 backdrop-blur">
            <span className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-gold-400 text-gold-400" />
              ))}
            </span>
            <span className="text-sm font-semibold text-gold-300">
              {site.slogan} · {site.area}
            </span>
          </div>

          <h1 className="mt-6 text-white text-[2.9rem] leading-[0.98] sm:text-6xl lg:text-[5rem]">
            NYC&apos;s
            <br />
            <span className="text-gold-grad">Red Carpet</span>
            <br />
            Plumbers.
          </h1>

          <p className="mt-7 max-w-xl text-lg text-white/80 leading-relaxed">
            Imagine plumbers who roll out a red carpet, cover their boots, and
            treat your home like a celebrity&apos;s. That&apos;s Hub Plumbing &amp;
            Mechanical — master-plumber quality for homes &amp; businesses across
            New York City.
          </p>

          <div className="mt-9 flex flex-col sm:flex-row gap-4">
            <a
              href="#contact"
              className="group inline-flex items-center justify-center gap-2 bg-gold-grad px-8 py-4 text-base font-extrabold uppercase tracking-wide text-ink transition-all hover:brightness-110"
            >
              Book Online
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href={site.phoneHref}
              className="inline-flex items-center justify-center gap-2 border border-white/25 bg-white/5 px-8 py-4 text-base font-bold text-white backdrop-blur transition-all hover:bg-white hover:text-ink"
            >
              <Phone className="h-5 w-5" />
              {site.phone}
            </a>
          </div>

          <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm">
            <span className="text-white/70">
              <span className="text-gold-400 font-bold">Licensed Master Plumber</span> #2391
            </span>
            <span className="text-white/70">
              <span className="text-gold-400 font-bold">24/7</span> Emergency Service
            </span>
            <span className="text-white/70">
              <span className="text-gold-400 font-bold">Same-Day</span> Available
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
