"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  value: string; // e.g. "25+", "12k+", "5.0", "24/7"
  className?: string;
};

/** Animates the leading number in a string while preserving suffixes/symbols. */
export default function CountUp({ value, className = "" }: Props) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [display, setDisplay] = useState(value);
  const done = useRef(false);

  const match = value.match(/^([\d.]+)(.*)$/);
  const target = match ? parseFloat(match[1]) : null;
  const suffix = match ? match[2] : "";
  const decimals = match && match[1].includes(".") ? 1 : 0;

  useEffect(() => {
    if (target === null) return;
    const el = ref.current;
    if (!el) return;

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting && !done.current) {
            done.current = true;
            const dur = 1400;
            const start = performance.now();
            const tick = (now: number) => {
              const t = Math.min(1, (now - start) / dur);
              const eased = 1 - Math.pow(1 - t, 3);
              const cur = (target * eased).toFixed(decimals);
              setDisplay(cur + suffix);
              if (t < 1) requestAnimationFrame(tick);
              else setDisplay(value);
            };
            requestAnimationFrame(tick);
            obs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.4 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [target, suffix, decimals, value]);

  return (
    <span ref={ref} className={className}>
      {target === null ? value : display}
    </span>
  );
}
