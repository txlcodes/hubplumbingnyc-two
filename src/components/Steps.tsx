import { steps } from "@/lib/site";
import Reveal from "./Reveal";

export default function Steps() {
  return (
    <section className="py-24 bg-cream">
      <div className="container-x">
        <Reveal className="max-w-2xl">
          <p className="kicker text-gold-600">The Hub Experience</p>
          <h2 className="mt-3 text-4xl sm:text-5xl text-ink">
            What it&apos;s like to{" "}
            <span className="text-gold-grad">work with us.</span>
          </h2>
        </Reveal>

        <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((p, i) => (
            <Reveal
              key={p.step}
              delay={((i % 4) + 1) as 1 | 2 | 3 | 4}
              className="relative bg-white border border-ink/10 p-7 transition-all hover:-translate-y-1.5 hover:shadow-xl"
            >
              <span className="text-5xl font-extrabold font-display text-gold-grad">
                {p.step}
              </span>
              <h3 className="mt-4 text-xl text-ink">{p.title}</h3>
              <p className="mt-2.5 text-[15px] leading-relaxed text-ink/60">
                {p.desc}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
