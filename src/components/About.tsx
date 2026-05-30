import Image from "next/image";
import { Phone, Award, ShieldCheck } from "lucide-react";
import { site } from "@/lib/site";
import Reveal from "./Reveal";

export default function About() {
  return (
    <section id="about" className="py-24 bg-white overflow-hidden">
      <div className="container-x grid lg:grid-cols-2 gap-14 items-center">
        {/* Image */}
        <Reveal className="relative order-2 lg:order-1">
          <div className="relative aspect-[4/3] overflow-hidden border border-ink/10 shadow-xl">
            <Image
              src="/images/boiler-work.png"
              alt="Hub's Master Plumber servicing a boiler and copper piping in NYC"
              fill
              className="object-cover"
            />
          </div>
          <div className="absolute -top-5 -right-3 sm:right-6 bg-ink text-white px-6 py-4 shadow-2xl border-l-4 border-gold-500">
            <div className="text-3xl font-extrabold leading-none font-display text-gold-grad">
              20+
            </div>
            <div className="text-xs font-semibold uppercase tracking-wide text-white/70 mt-1">
              Years in NYC
            </div>
          </div>
        </Reveal>

        {/* Text */}
        <div className="order-1 lg:order-2">
          <Reveal>
            <p className="kicker text-gold-600">Our Master Plumber</p>
            <h2 className="mt-3 text-4xl sm:text-5xl text-ink">
              Led by a licensed NYC{" "}
              <span className="text-gold-grad">Master Plumber.</span>
            </h2>
            <p className="mt-5 text-lg text-ink/65 leading-relaxed">
              Based at 103 Charles Street in the West Village, Hub Plumbing &amp;
              Mechanical is your premier plumbing &amp; heating company for the
              Greater New York City metro area. Prompt, expert service for homes
              and businesses — backed by real master-plumber credentials.
            </p>
          </Reveal>

          <Reveal className="mt-8 space-y-4" delay={1}>
            <div className="flex items-start gap-4 border border-ink/10 p-5">
              <span className="grid place-items-center h-11 w-11 bg-gold-grad text-ink shrink-0">
                <Award className="h-5 w-5" />
              </span>
              <div>
                <div className="font-bold text-ink">{site.masterPlumber}</div>
                <div className="text-sm text-ink/60">{site.license}</div>
              </div>
            </div>
            <div className="flex items-start gap-4 border border-ink/10 p-5">
              <span className="grid place-items-center h-11 w-11 bg-gold-grad text-ink shrink-0">
                <ShieldCheck className="h-5 w-5" />
              </span>
              <div>
                <div className="font-bold text-ink">Backflow Prevention Specialist</div>
                <div className="text-sm text-ink/60">{site.backflow}</div>
              </div>
            </div>
          </Reveal>

          <Reveal className="mt-8 flex flex-col sm:flex-row gap-4" delay={2}>
            <a
              href="#contact"
              className="inline-flex items-center justify-center bg-ink px-7 py-3.5 font-bold text-white transition-colors hover:bg-charcoal"
            >
              Book Online
            </a>
            <a
              href={site.phoneHref}
              className="inline-flex items-center justify-center gap-2 border border-ink/20 px-7 py-3.5 font-bold text-ink transition-colors hover:border-gold-500 hover:text-gold-700"
            >
              <Phone className="h-4 w-4" /> {site.phone}
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
