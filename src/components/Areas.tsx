import Image from "next/image";
import { MapPin } from "lucide-react";
import { areas, site } from "@/lib/site";
import Reveal from "./Reveal";

export default function Areas() {
  return (
    <section id="areas" className="py-24 bg-white overflow-hidden">
      <div className="container-x">
        <Reveal className="grid lg:grid-cols-2 gap-10 items-end">
          <div>
            <p className="kicker text-gold-600">Where We Work</p>
            <h2 className="mt-3 text-4xl sm:text-5xl text-ink">
              Serving all of{" "}
              <span className="text-gold-grad">New York City.</span>
            </h2>
            <p className="mt-5 text-lg text-ink/65 max-w-lg">
              From our West Village home base, Hub serves Manhattan, Brooklyn,
              Queens, the Bronx and Staten Island — fast, wherever you are.
            </p>
          </div>
          <div className="relative aspect-[16/9] overflow-hidden border border-ink/10">
            <Image
              src="/images/hero-nyc.jpg"
              alt="New York City — Hub Plumbing service area"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent" />
            <div className="absolute bottom-4 left-4 flex items-center gap-2 bg-white/95 px-4 py-2.5">
              <MapPin className="h-4 w-4 text-gold-600" />
              <span className="text-sm font-bold text-ink">
                {site.address}, {site.city}
              </span>
            </div>
          </div>
        </Reveal>

        <div className="mt-14 grid md:grid-cols-3 gap-px bg-ink/10 border border-ink/10">
          {Object.entries(areas).map(([borough, hoods], i) => (
            <Reveal
              key={borough}
              delay={((i % 3) + 1) as 1 | 2 | 3}
              className="bg-white p-8"
            >
              <h3 className="text-xl text-ink flex items-center gap-2">
                <span className="h-2 w-2 bg-gold-500" />
                {borough}
              </h3>
              <div className="mt-5 flex flex-wrap gap-2">
                {hoods.map((h) => (
                  <span
                    key={h}
                    className="text-sm font-medium text-ink/70 border border-ink/10 px-3 py-1.5 hover:border-gold-500 hover:text-gold-700 transition-colors"
                  >
                    {h}
                  </span>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
