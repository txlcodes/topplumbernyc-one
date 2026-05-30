import Image from "next/image";
import { Phone, Star, ShieldCheck, Clock, BadgeCheck } from "lucide-react";
import { site } from "@/lib/site";

const badges = [
  { icon: ShieldCheck, label: "Licensed & Insured" },
  { icon: Clock, label: "24/7 Emergency" },
  { icon: BadgeCheck, label: "Free On-Site Quotes" },
];

export default function Hero() {
  return (
    <section id="top" className="relative min-h-[100svh] flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="/images/licensed-plumber.jpg"
          alt="Licensed A&E plumber working on pipes in Manhattan"
          fill
          priority
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-dark/95 via-brand-dark/80 to-brand-dark/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/90 via-transparent to-brand-dark/40" />
      </div>

      <div className="container-x relative z-10 pt-32 pb-20">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 backdrop-blur reveal in-view">
            <span className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-red text-red" />
              ))}
            </span>
            <span className="text-sm font-semibold text-white">
              {site.rating} Rating · {site.tagline}
            </span>
          </div>

          <h1 className="mt-6 text-white text-[2.7rem] leading-[1.02] sm:text-6xl lg:text-[4.6rem] reveal in-view">
            Reliable, Honest
            <br />
            <span className="text-gradient">NYC Plumbing</span>
            <br />
            Done Right.
          </h1>

          <p className="mt-6 max-w-xl text-lg text-white/85 reveal in-view">
            Manhattan&apos;s top licensed plumbing &amp; heating team. From
            emergency leaks to full remodels — we fix it fast, explain everything,
            and charge a fair, upfront price.
          </p>

          <div className="mt-9 flex flex-col sm:flex-row gap-4 reveal in-view">
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full bg-red px-8 py-4 text-base font-bold text-white shadow-[0_16px_40px_-12px_rgba(225,29,42,0.9)] transition-all hover:bg-red-dark hover:-translate-y-0.5"
            >
              Get Your Free Quote
            </a>
            <a
              href={site.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white/10 border border-white/25 px-8 py-4 text-base font-bold text-white backdrop-blur transition-all hover:bg-white hover:text-brand"
            >
              <Phone className="h-5 w-5" />
              {site.phone}
            </a>
          </div>

          <div className="mt-12 flex flex-wrap gap-x-8 gap-y-4 reveal in-view">
            {badges.map((b) => (
              <div key={b.label} className="flex items-center gap-2.5 text-white">
                <b.icon className="h-5 w-5 text-red" />
                <span className="text-sm font-semibold">{b.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="absolute bottom-7 left-1/2 -translate-x-1/2 z-10 hidden md:flex flex-col items-center gap-2 text-white/60">
        <span className="text-xs font-semibold tracking-widest uppercase">Scroll</span>
        <span className="h-10 w-[1.5px] bg-gradient-to-b from-white/60 to-transparent animate-floaty" />
      </div>
    </section>
  );
}
