import {
  Waves,
  Siren,
  Flame,
  Droplets,
  Gauge,
  ShowerHead,
  Wrench,
  Bath,
  Pipette,
  Filter,
  Recycle,
  Activity,
  ArrowRight,
  type LucideIcon,
} from "lucide-react";
import { services } from "@/lib/site";
import Reveal from "./Reveal";

const icons: Record<string, LucideIcon> = {
  Waves,
  Siren,
  Flame,
  Droplets,
  Gauge,
  ShowerHead,
  Wrench,
  Bath,
  Pipette,
  Filter,
  Recycle,
  Activity,
};

export default function Services() {
  return (
    <section id="services" className="py-24 bg-slate-50">
      <div className="container-x">
        <Reveal className="max-w-2xl mx-auto text-center">
          <p className="text-red font-bold uppercase tracking-widest text-sm">
            Maintenance · Repairs · Installations
          </p>
          <h2 className="mt-3 text-4xl sm:text-5xl text-navy-700">
            Our Main <span className="text-gradient">Services</span>
          </h2>
          <p className="mt-5 text-lg text-slate-600">
            From a dripping faucet to a building-wide re-pipe, our licensed team
            handles every residential and commercial plumbing job in NYC.
          </p>
        </Reveal>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((s, i) => {
            const Icon = icons[s.icon] ?? Wrench;
            return (
              <Reveal
                key={s.title}
                delay={((i % 3) + 1) as 1 | 2 | 3}
                className="group relative rounded-2xl bg-white p-7 shadow-soft border border-slate-100 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card hover:border-transparent overflow-hidden"
              >
                <span className="absolute right-5 top-5 text-6xl font-extrabold font-display text-slate-100 group-hover:text-navy-50 transition-colors select-none">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="relative">
                  <span className="grid place-items-center h-14 w-14 rounded-xl bg-navy-50 text-navy-700 group-hover:bg-red group-hover:text-white transition-colors">
                    <Icon className="h-7 w-7" />
                  </span>
                  <h3 className="mt-5 text-xl text-navy-700">{s.title}</h3>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-slate-600">
                    {s.desc}
                  </p>
                  <a
                    href="#contact"
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-red opacity-0 -translate-x-2 transition-all group-hover:opacity-100 group-hover:translate-x-0"
                  >
                    Request service <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
