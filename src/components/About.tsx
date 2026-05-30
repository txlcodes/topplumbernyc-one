import Image from "next/image";
import { Check, Phone } from "lucide-react";
import { reasons, site } from "@/lib/site";
import Reveal from "./Reveal";

export default function About() {
  return (
    <section id="why" className="py-24 bg-white overflow-hidden">
      <div className="container-x grid lg:grid-cols-2 gap-14 items-center">
        <Reveal className="relative">
          <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-card">
            <Image
              src="/images/plumber-work.jpg"
              alt="A&E plumber repairing pipework under a sink"
              fill
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-8 -right-2 sm:right-8 w-44 sm:w-56 aspect-square rounded-2xl overflow-hidden border-8 border-white shadow-card hidden sm:block">
            <Image
              src="/images/water-heater.jpg"
              alt="Modern plumbing installation"
              fill
              className="object-cover"
            />
          </div>
          <div className="absolute -top-5 -left-3 sm:left-6 rounded-2xl bg-red px-6 py-4 text-white shadow-[0_18px_40px_-12px_rgba(225,29,42,0.8)]">
            <div className="text-4xl font-extrabold leading-none font-display">25+</div>
            <div className="text-xs font-semibold uppercase tracking-wide mt-1">
              Years in NYC
            </div>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <p className="text-red font-bold uppercase tracking-widest text-sm">
              Why Choose A&E NYC Plumbing
            </p>
            <h2 className="mt-3 text-4xl sm:text-5xl text-navy-700">
              The plumbers New Yorkers actually{" "}
              <span className="text-gradient">trust.</span>
            </h2>
            <p className="mt-5 text-lg text-slate-600 leading-relaxed">
              A&E NYC Plumbing is a licensed maintenance and installation company
              built on a simple idea: reliable, honest, reasonably priced service.
              We solve difficult plumbing problems with lateral thinking — and we
              explain every step so you can make well-informed decisions.
            </p>
          </Reveal>

          <Reveal className="mt-8 grid sm:grid-cols-2 gap-x-6 gap-y-4" delay={1}>
            {reasons.map((r) => (
              <div key={r} className="flex items-start gap-3">
                <span className="mt-0.5 grid place-items-center h-6 w-6 shrink-0 rounded-full bg-navy-50 text-navy-700">
                  <Check className="h-4 w-4" strokeWidth={3} />
                </span>
                <span className="text-[15px] font-medium text-slate-700">{r}</span>
              </div>
            ))}
          </Reveal>

          <Reveal className="mt-10 flex flex-col sm:flex-row gap-4" delay={2}>
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full bg-navy-700 px-7 py-3.5 font-bold text-white transition-all hover:bg-brand-dark hover:-translate-y-0.5"
            >
              Book a Job
            </a>
            <a
              href={site.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-navy-100 px-7 py-3.5 font-bold text-navy-700 transition-all hover:border-red hover:text-red"
            >
              <Phone className="h-4 w-4" /> {site.phone}
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
