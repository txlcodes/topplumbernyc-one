import { stats } from "@/lib/site";
import Reveal from "./Reveal";

export default function Stats() {
  return (
    <section className="relative bg-brand-dark py-16 overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
          backgroundSize: "32px 32px",
        }}
      />
      <div className="container-x relative grid grid-cols-2 lg:grid-cols-4 gap-y-10 gap-x-6">
        {stats.map((s, i) => (
          <Reveal
            key={s.label}
            delay={((i % 4) + 1) as 1 | 2 | 3 | 4}
            className="text-center"
          >
            <div className="text-5xl sm:text-6xl font-extrabold font-display text-white">
              {s.value}
            </div>
            <div className="mt-2 text-sm font-semibold uppercase tracking-wider text-white/55">
              {s.label}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
