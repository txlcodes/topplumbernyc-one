"use client";

import { useState } from "react";
import { Phone, Mail, MapPin, Clock, CheckCircle2 } from "lucide-react";
import { site, services } from "@/lib/site";

const details = [
  { icon: Phone, label: "Call Us", value: site.phone, href: site.phoneHref },
  { icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
  { icon: MapPin, label: "Visit", value: site.address },
  { icon: Clock, label: "Hours", value: site.hours },
];

export default function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <section id="contact" className="py-24 bg-brand-dark relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
          backgroundSize: "30px 30px",
        }}
      />
      <div className="container-x relative grid lg:grid-cols-2 gap-12">
        <div>
          <p className="text-red font-bold uppercase tracking-widest text-sm">
            Get In Touch
          </p>
          <h2 className="mt-3 text-4xl sm:text-5xl text-white">
            Claim Your <span className="text-gradient">Free Quote</span>
          </h2>
          <p className="mt-5 text-lg text-white/75 max-w-lg">
            Tell us what&apos;s going on and we&apos;ll get back to you fast with
            honest advice and a fair price. Ask for our references any time.
          </p>

          <div className="mt-10 grid sm:grid-cols-2 gap-5">
            {details.map((d) => {
              const content = (
                <div className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition-colors hover:border-red/50">
                  <span className="grid place-items-center h-11 w-11 shrink-0 rounded-xl bg-red text-white">
                    <d.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wide text-white/50">
                      {d.label}
                    </div>
                    <div className="mt-1 font-bold text-white">{d.value}</div>
                  </div>
                </div>
              );
              return d.href ? (
                <a key={d.label} href={d.href}>
                  {content}
                </a>
              ) : (
                <div key={d.label}>{content}</div>
              );
            })}
          </div>
        </div>

        <div className="rounded-3xl bg-white p-7 sm:p-9 shadow-2xl">
          {sent ? (
            <div className="h-full min-h-[420px] flex flex-col items-center justify-center text-center">
              <CheckCircle2 className="h-16 w-16 text-green-500" />
              <h3 className="mt-5 text-2xl text-navy-700">Request Received!</h3>
              <p className="mt-3 text-slate-600 max-w-sm">
                Thanks for reaching out. A member of the A&E NYC Plumbing team will
                contact you shortly. For urgent jobs, call{" "}
                <a href={site.phoneHref} className="font-bold text-red">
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
              <h3 className="text-2xl text-navy-700">Request a callback</h3>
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
              <Field
                label="Email"
                name="email"
                type="email"
                placeholder="you@email.com"
              />
              <div>
                <label className="block text-sm font-semibold text-navy-700 mb-1.5">
                  Service Needed
                </label>
                <select
                  name="service"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-[15px] text-navy-700 outline-none transition focus:border-red focus:bg-white"
                  defaultValue=""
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
                <label className="block text-sm font-semibold text-navy-700 mb-1.5">
                  How can we help?
                </label>
                <textarea
                  name="message"
                  rows={4}
                  placeholder="Describe the issue…"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-[15px] text-navy-700 outline-none transition focus:border-red focus:bg-white resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-full bg-red px-6 py-4 text-base font-bold text-white shadow-[0_14px_30px_-12px_rgba(225,29,42,0.9)] transition-all hover:bg-red-dark hover:-translate-y-0.5"
              >
                Get My Free Quote
              </button>
              <p className="text-center text-xs text-slate-400">
                No obligation · Free on-site estimates · References available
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
      <label className="block text-sm font-semibold text-navy-700 mb-1.5">
        {label} {required && <span className="text-red">*</span>}
      </label>
      <input
        type={type}
        name={name}
        placeholder={placeholder}
        required={required}
        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-[15px] text-navy-700 outline-none transition focus:border-red focus:bg-white"
      />
    </div>
  );
}
