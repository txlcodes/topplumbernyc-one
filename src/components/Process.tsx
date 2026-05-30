import { process } from "@/lib/site";
import Reveal from "./Reveal";

export default function Process() {
  return (
    <section id="process" className="py-24 bg-white">
      <div className="container-x">
        <Reveal className="max-w-2xl mx-auto text-center">
          <p className="text-red font-bold uppercase tracking-widest text-sm">
            Simple &amp; Stress-Free
          </p>
          <h2 className="mt-3 text-4xl sm:text-5xl text-navy-700">
            How We <span className="text-gradient">Work</span>
          </h2>
          <p className="mt-5 text-lg text-slate-600">
            No surprises, no pressure — just clear communication and quality work
            from the first call to the final clean-up.
          </p>
        </Reveal>

        <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {process.map((p, i) => (
            <Reveal
              key={p.step}
              delay={((i % 4) + 1) as 1 | 2 | 3 | 4}
              className="relative"
            >
              <div className="h-full rounded-2xl border border-slate-100 bg-slate-50 p-7 transition-all hover:bg-white hover:shadow-card hover:-translate-y-1">
                <span className="text-5xl font-extrabold font-display text-navy-100">
                  {p.step}
                </span>
                <h3 className="mt-4 text-xl text-navy-700">{p.title}</h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-slate-600">
                  {p.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
