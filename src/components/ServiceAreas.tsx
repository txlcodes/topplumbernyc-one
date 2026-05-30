import Image from "next/image";
import { MapPin } from "lucide-react";
import { areas } from "@/lib/site";
import Reveal from "./Reveal";

export default function ServiceAreas() {
  return (
    <section id="areas" className="py-24 bg-white overflow-hidden">
      <div className="container-x grid lg:grid-cols-2 gap-14 items-center">
        <div>
          <Reveal>
            <p className="text-red font-bold uppercase tracking-widest text-sm">
              Where We Work
            </p>
            <h2 className="mt-3 text-4xl sm:text-5xl text-navy-700">
              Serving All of <span className="text-gradient">Manhattan</span>
            </h2>
            <p className="mt-5 text-lg text-slate-600">
              From the Financial District to Harlem, A&E NYC Plumbing is your
              local, licensed team — fast on arrival and always nearby.
            </p>
          </Reveal>

          <Reveal className="mt-8 flex flex-wrap gap-2.5" delay={1}>
            {areas.map((a) => (
              <span
                key={a}
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-semibold text-navy-700 transition-colors hover:border-red hover:text-red"
              >
                <MapPin className="h-3.5 w-3.5 text-red" />
                {a}
              </span>
            ))}
          </Reveal>
        </div>

        <Reveal className="relative" delay={1}>
          <div className="relative aspect-[5/4] rounded-3xl overflow-hidden shadow-card">
            <Image
              src="/images/nyc.jpg"
              alt="New York City — A&E NYC Plumbing service area"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/70 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 flex items-center gap-3 rounded-2xl bg-white/95 backdrop-blur px-5 py-4 shadow-lg">
              <span className="grid place-items-center h-11 w-11 rounded-full bg-red text-white shrink-0">
                <MapPin className="h-5 w-5" />
              </span>
              <div>
                <div className="font-bold text-navy-700">40 Fulton Street</div>
                <div className="text-sm text-slate-500">New York, NY 10038</div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
