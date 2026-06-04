"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { Phone, Star, ArrowRight, Droplet, Wrench, Flame } from "lucide-react";
import { site } from "@/lib/site";

export default function Hero() {
  const bgRef = useRef<HTMLDivElement | null>(null);
  const shapesRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = window.scrollY;
        if (bgRef.current) bgRef.current.style.transform = `translateY(${y * 0.18}px) scale(1.08)`;
        if (shapesRef.current) shapesRef.current.style.transform = `translateY(${y * -0.08}px)`;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section
      id="top"
      className="relative min-h-[100svh] flex items-center overflow-hidden bg-ink scene"
    >
      {/* Parallax background */}
      <div ref={bgRef} className="absolute inset-0 will-change-transform">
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

      {/* Floating 3D gold shapes */}
      <div ref={shapesRef} className="absolute inset-0 pointer-events-none">
        <div className="absolute right-[12%] top-[20%] float3d">
          <div className="grid place-items-center h-20 w-20 rounded-2xl bg-gold-grad/90 shadow-[0_20px_60px_-12px_rgba(227,170,43,0.6)] rotate-12">
            <Droplet className="h-9 w-9 text-ink" />
          </div>
        </div>
        <div className="absolute right-[26%] bottom-[22%] float3d-slow">
          <div className="grid place-items-center h-16 w-16 rounded-xl border border-gold-500/40 bg-ink/40 backdrop-blur shadow-2xl -rotate-6">
            <Wrench className="h-7 w-7 text-gold-300" />
          </div>
        </div>
        <div className="absolute right-[8%] bottom-[34%] float3d hidden lg:block">
          <div className="grid place-items-center h-14 w-14 rounded-full bg-ink/50 border border-gold-500/30 backdrop-blur">
            <Flame className="h-6 w-6 text-gold-400" />
          </div>
        </div>
      </div>

      {/* Thin gold rule motif */}
      <div className="absolute left-0 top-1/2 hidden lg:block h-px w-24 bg-gold-grad" />

      <div className="container-x relative z-10 pt-40 pb-28 md:pt-44">
        <div className="max-w-3xl reveal-3d in-view">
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
            <span className="shimmer">Red Carpet</span>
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
              className="group inline-flex items-center justify-center gap-2 bg-gold-grad px-8 py-4 text-base font-extrabold uppercase tracking-wide text-ink shadow-[0_16px_40px_-12px_rgba(227,170,43,0.7)] transition-all hover:brightness-110 hover:-translate-y-0.5"
            >
              Book Online
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href={site.phoneHref}
              className="inline-flex items-center justify-center gap-2 border border-white/25 bg-white/5 px-8 py-4 text-base font-bold text-white backdrop-blur transition-all hover:bg-white hover:text-ink hover:-translate-y-0.5"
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

      {/* Scroll hint */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 hidden md:flex flex-col items-center gap-2">
        <span className="grid h-9 w-5 place-items-start justify-center rounded-full border border-white/30 pt-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-gold-400 scrolldot" />
        </span>
      </div>
    </section>
  );
}
