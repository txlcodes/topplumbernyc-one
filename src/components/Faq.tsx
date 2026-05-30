"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { faqs } from "@/lib/site";
import Reveal from "./Reveal";

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 bg-slate-50">
      <div className="container-x max-w-3xl">
        <Reveal className="text-center">
          <p className="text-red font-bold uppercase tracking-widest text-sm">
            Good to Know
          </p>
          <h2 className="mt-3 text-4xl sm:text-5xl text-navy-700">
            Frequently Asked <span className="text-gradient">Questions</span>
          </h2>
        </Reveal>

        <Reveal className="mt-12 space-y-4" delay={1}>
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div
                key={f.q}
                className={`rounded-2xl border bg-white overflow-hidden transition-all ${
                  isOpen ? "border-red shadow-soft" : "border-slate-200"
                }`}
              >
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="text-lg font-bold text-navy-700">{f.q}</span>
                  <span
                    className={`grid place-items-center h-8 w-8 shrink-0 rounded-full transition-all ${
                      isOpen ? "bg-red text-white rotate-45" : "bg-navy-50 text-navy-700"
                    }`}
                  >
                    <Plus className="h-5 w-5" />
                  </span>
                </button>
                <div
                  className="grid transition-all duration-300 ease-out"
                  style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-6 text-[15px] leading-relaxed text-slate-600">
                      {f.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
