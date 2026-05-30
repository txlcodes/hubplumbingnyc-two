"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Phone, Menu, X, MapPin } from "lucide-react";
import { nav, site } from "@/lib/site";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header className="fixed top-0 inset-x-0 z-50">
      {/* Utility bar */}
      <div className="hidden md:block bg-ink text-white/70 text-[13px]">
        <div className="container-x flex items-center justify-between h-9">
          <div className="flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5 text-gold-400" />
            <span>{site.address}, {site.city}</span>
          </div>
          <div className="flex items-center gap-5">
            <span className="text-gold-400 font-semibold tracking-wide">
              {site.license}
            </span>
            <span className="h-3 w-px bg-white/15" />
            <span>{site.hours}</span>
          </div>
        </div>
      </div>

      {/* Main bar */}
      <div
        className={`transition-all duration-300 ${
          scrolled ? "bg-ink/95 backdrop-blur shadow-lg" : "bg-ink"
        }`}
      >
        <div className="container-x flex items-center justify-between h-[68px]">
          <a href="#top" className="flex items-center shrink-0">
            <Image
              src="/images/logo.png"
              alt="Hub Plumbing & Mechanical"
              width={150}
              height={45}
              className="h-9 w-auto md:h-10"
              priority
            />
          </a>

          <nav className="hidden lg:flex items-center gap-7">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-[14px] font-semibold text-white/80 hover:text-gold-400 transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={site.phoneHref}
              className="hidden sm:flex items-center gap-2 text-white font-bold"
            >
              <Phone className="h-4 w-4 text-gold-400" />
              {site.phone}
            </a>
            <a
              href="#contact"
              className="hidden md:inline-flex items-center bg-gold-grad px-5 py-2.5 text-sm font-extrabold uppercase tracking-wide text-ink transition-all hover:brightness-110"
            >
              Book Online
            </a>
            <button
              aria-label="Toggle menu"
              onClick={() => setOpen((v) => !v)}
              className="lg:hidden grid place-items-center h-10 w-10 text-white"
            >
              {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`lg:hidden fixed inset-x-0 top-[68px] bottom-0 bg-ink/98 backdrop-blur-md transition-all duration-300 ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <nav className="container-x flex flex-col pt-4">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="text-white/85 text-lg font-semibold py-3.5 border-b border-white/10"
            >
              {item.label}
            </a>
          ))}
          <a
            href={site.phoneHref}
            className="mt-6 flex items-center justify-center gap-2 bg-gold-grad px-6 py-4 text-base font-extrabold uppercase tracking-wide text-ink"
          >
            <Phone className="h-5 w-5" /> Call {site.phone}
          </a>
        </nav>
      </div>
    </header>
  );
}
