"use client";

import { useState } from "react";
import { Phone, MapPin, Clock, CheckCircle2 } from "lucide-react";
import { site, services } from "@/lib/site";

export default function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <section id="contact" className="relative bg-ink py-24 overflow-hidden">
      <div className="absolute -top-24 right-0 h-80 w-80 rounded-full bg-gold-500/10 blur-3xl" />
      <div className="container-x relative grid lg:grid-cols-2 gap-12">
        {/* Left */}
        <div>
          <p className="kicker text-gold-400">Get In Touch</p>
          <h2 className="mt-3 text-4xl sm:text-5xl text-white">
            Roll out the <span className="text-gold-grad">red carpet.</span>
          </h2>
          <p className="mt-5 text-lg text-white/70 max-w-lg">
            Book online or call and reach a real, in-house operator. Same-day and
            24/7 emergency service across NYC.
          </p>

          <div className="mt-10 space-y-4">
            <a
              href={site.phoneHref}
              className="flex items-center gap-4 border border-white/10 bg-white/[0.03] p-5 transition-colors hover:border-gold-500/50"
            >
              <span className="grid place-items-center h-12 w-12 bg-gold-grad text-ink shrink-0">
                <Phone className="h-6 w-6" />
              </span>
              <div>
                <div className="text-xs font-semibold uppercase tracking-wide text-white/50">
                  Call Us
                </div>
                <div className="mt-0.5 text-xl font-extrabold text-white font-display">
                  {site.phone}
                </div>
              </div>
            </a>
            <div className="flex items-center gap-4 border border-white/10 bg-white/[0.03] p-5">
              <span className="grid place-items-center h-12 w-12 bg-gold-grad text-ink shrink-0">
                <MapPin className="h-6 w-6" />
              </span>
              <div>
                <div className="text-xs font-semibold uppercase tracking-wide text-white/50">
                  Visit
                </div>
                <div className="mt-0.5 font-bold text-white">{site.address}</div>
                <div className="text-sm text-white/60">{site.city}</div>
              </div>
            </div>
            <div className="flex items-center gap-4 border border-white/10 bg-white/[0.03] p-5">
              <span className="grid place-items-center h-12 w-12 bg-gold-grad text-ink shrink-0">
                <Clock className="h-6 w-6" />
              </span>
              <div>
                <div className="text-xs font-semibold uppercase tracking-wide text-white/50">
                  Hours
                </div>
                <div className="mt-0.5 font-bold text-white">{site.hours}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="bg-white p-7 sm:p-9 shadow-2xl">
          {sent ? (
            <div className="h-full min-h-[440px] flex flex-col items-center justify-center text-center">
              <CheckCircle2 className="h-16 w-16 text-gold-600" />
              <h3 className="mt-5 text-2xl text-ink">Request received!</h3>
              <p className="mt-3 text-ink/60 max-w-sm">
                Thank you — a Hub team member will be in touch shortly. For urgent
                jobs, call{" "}
                <a href={site.phoneHref} className="font-bold text-gold-700">
                  {site.phone}
                </a>
                .
              </p>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              className="space-y-4"
            >
              <h3 className="text-2xl text-ink">Request service</h3>
              <div className="grid sm:grid-cols-2 gap-4">
                <Field label="Full Name" name="name" placeholder="Jane Smith" required />
                <Field
                  label="Phone"
                  name="phone"
                  type="tel"
                  placeholder="(212) 555-0123"
                  required
                />
              </div>
              <Field label="Email" name="email" type="email" placeholder="you@email.com" />
              <div>
                <label className="block text-sm font-semibold text-ink mb-1.5">
                  Service Needed
                </label>
                <select
                  name="service"
                  defaultValue=""
                  className="w-full border border-ink/15 bg-cream px-4 py-3 text-[15px] text-ink outline-none transition focus:border-gold-500 focus:bg-white"
                >
                  <option value="" disabled>
                    Select a service…
                  </option>
                  {services.map((s) => (
                    <option key={s.title}>{s.title}</option>
                  ))}
                  <option>Other / Not sure</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-ink mb-1.5">
                  How can we help?
                </label>
                <textarea
                  name="message"
                  rows={4}
                  placeholder="Describe the issue…"
                  className="w-full border border-ink/15 bg-cream px-4 py-3 text-[15px] text-ink outline-none transition focus:border-gold-500 focus:bg-white resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-gold-grad px-6 py-4 text-base font-extrabold uppercase tracking-wide text-ink transition-all hover:brightness-110"
              >
                Request My Service
              </button>
              <p className="text-center text-xs text-ink/40">
                Same-day available · 24/7 emergency · NYC Master Plumber #2391
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
  required,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="block text-sm font-semibold text-ink mb-1.5">
        {label} {required && <span className="text-gold-600">*</span>}
      </label>
      <input
        type={type}
        name={name}
        placeholder={placeholder}
        required={required}
        className="w-full border border-ink/15 bg-cream px-4 py-3 text-[15px] text-ink outline-none transition focus:border-gold-500 focus:bg-white"
      />
    </div>
  );
}
