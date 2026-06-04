import { stats } from "@/lib/site";
import Reveal from "./Reveal";
import CountUp from "./CountUp";

export default function Stats() {
  return (
    <section className="bg-gold-grad py-14">
      <div className="container-x grid grid-cols-2 lg:grid-cols-4 gap-y-8 gap-x-6 divide-ink/15 lg:divide-x">
        {stats.map((s, i) => (
          <Reveal
            key={s.label}
            delay={((i % 4) + 1) as 1 | 2 | 3 | 4}
            className="text-center"
          >
            <CountUp
              value={s.value}
              className="block text-4xl sm:text-5xl font-extrabold font-display text-ink"
            />
            <div className="mt-2 text-sm font-bold uppercase tracking-wider text-ink/70">
              {s.label}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
