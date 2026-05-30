"use client";

import { useState } from "react";
import Image from "next/image";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { testimonials } from "@/lib/site";

export default function Testimonials() {
  const [i, setI] = useState(0);
  const t = testimonials[i];
  const go = (d: number) =>
    setI((prev) => (prev + d + testimonials.length) % testimonials.length);

  return (
    <section id="reviews" className="relative bg-ink py-24 overflow-hidden">
      <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-gold-500/10 blur-3xl" />
      <div className="container-x relative">
        <div className="max-w-2xl">
          <p className="kicker text-gold-400">5-Star Reviews</p>
          <h2 className="mt-3 text-4xl sm:text-5xl text-white">
            Hear from <span className="text-gold-grad">our customers.</span>
          </h2>
        </div>

        <div className="mt-12 grid lg:grid-cols-2 items-stretch border border-white/10">
          {/* Image */}
          <div className="relative min-h-[320px] lg:min-h-[480px] overflow-hidden">
            <Image
              src="/images/plumber.jpg"
              alt="Hub plumber on the job in NYC"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/70 to-transparent" />
          </div>

          {/* Quote */}
          <div className="bg-white p-9 sm:p-12 flex flex-col justify-center">
            <Quote className="h-10 w-10 text-gold-500" />
            <div className="mt-4 flex gap-1">
              {[...Array(5)].map((_, j) => (
                <Star key={j} className="h-5 w-5 fill-gold-400 text-gold-400" />
              ))}
            </div>
            <p className="mt-5 text-lg sm:text-xl leading-relaxed text-ink/85 font-medium">
              &ldquo;{t.text}&rdquo;
            </p>
            <div className="mt-7">
              <div className="font-extrabold text-ink font-display text-lg">
                {t.name}
              </div>
              <div className="text-sm text-ink/55">{t.area}</div>
            </div>

            <div className="mt-8 flex items-center gap-4">
              <button
                onClick={() => go(-1)}
                aria-label="Previous review"
                className="grid place-items-center h-11 w-11 border border-ink/15 text-ink hover:bg-gold-grad hover:border-transparent transition-colors"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <span className="text-sm font-bold text-ink/50">
                {i + 1} / {testimonials.length}
              </span>
              <button
                onClick={() => go(1)}
                aria-label="Next review"
                className="grid place-items-center h-11 w-11 border border-ink/15 text-ink hover:bg-gold-grad hover:border-transparent transition-colors"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
