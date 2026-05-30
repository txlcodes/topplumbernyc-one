import { Star, Quote } from "lucide-react";
import { testimonials } from "@/lib/site";
import Reveal from "./Reveal";

export default function Testimonials() {
  return (
    <section id="reviews" className="py-24 bg-slate-50 overflow-hidden">
      <div className="container-x">
        <Reveal className="max-w-2xl mx-auto text-center">
          <div className="inline-flex items-center gap-2">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="h-6 w-6 fill-red text-red" />
            ))}
          </div>
          <h2 className="mt-4 text-4xl sm:text-5xl text-navy-700">
            Rated <span className="text-gradient">5 out of 5</span> by NYC
          </h2>
          <p className="mt-5 text-lg text-slate-600">
            A track record of happy customers across Manhattan. Here&apos;s what
            our neighbors say.
          </p>
        </Reveal>

        <div className="mt-14 grid md:grid-cols-2 gap-6">
          {testimonials.map((t, i) => (
            <Reveal
              key={t.name}
              delay={((i % 2) + 1) as 1 | 2}
              className="relative rounded-2xl bg-white p-8 shadow-soft border border-slate-100"
            >
              <Quote className="absolute right-7 top-7 h-10 w-10 text-navy-50" />
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} className="h-5 w-5 fill-red text-red" />
                ))}
              </div>
              <p className="mt-4 text-lg leading-relaxed text-slate-700">
                &ldquo;{t.text}&rdquo;
              </p>
              <div className="mt-6 flex items-center gap-3">
                <span className="grid place-items-center h-11 w-11 rounded-full bg-navy-700 text-white font-bold">
                  {t.name.charAt(0)}
                </span>
                <div>
                  <div className="font-bold text-navy-700">{t.name}</div>
                  <div className="text-sm text-slate-500">{t.area}</div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
