import Image from "next/image";
import { Phone, MapPin, Clock, Star } from "lucide-react";
import { site, nav, services } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="bg-ink text-white/60">
      <div className="container-x py-16 grid md:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <Image
            src="/images/logo.png"
            alt="Hub Plumbing & Mechanical"
            width={160}
            height={48}
            className="h-11 w-auto"
          />
          <p className="mt-5 text-sm leading-relaxed">
            {site.tagline}. NYC&apos;s Red Carpet plumbing &amp; heating company —
            master-plumber quality for homes and businesses across the five
            boroughs.
          </p>
          <div className="mt-5 flex items-center gap-1.5">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="h-4 w-4 fill-gold-400 text-gold-400" />
            ))}
            <span className="ml-1 text-sm font-semibold text-white">
              Red Carpet Rated
            </span>
          </div>
        </div>

        <div>
          <h4 className="text-white text-base font-bold">Explore</h4>
          <ul className="mt-5 space-y-3 text-sm">
            {nav.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="hover:text-gold-400 transition-colors">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white text-base font-bold">Services</h4>
          <ul className="mt-5 space-y-3 text-sm">
            {services.slice(0, 6).map((s) => (
              <li key={s.title}>
                <a href="#services" className="hover:text-gold-400 transition-colors">
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white text-base font-bold">Contact</h4>
          <ul className="mt-5 space-y-4 text-sm">
            <li className="flex items-start gap-3">
              <Phone className="h-4 w-4 mt-0.5 text-gold-400 shrink-0" />
              <a href={site.phoneHref} className="hover:text-gold-400 transition-colors">
                {site.phone}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="h-4 w-4 mt-0.5 text-gold-400 shrink-0" />
              <span>
                {site.address}
                <br />
                {site.city}
              </span>
            </li>
            <li className="flex items-start gap-3">
              <Clock className="h-4 w-4 mt-0.5 text-gold-400 shrink-0" />
              <span>{site.hours}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <p>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <p>
            {site.license} · {site.backflow}
          </p>
        </div>
      </div>
    </footer>
  );
}
