"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Phone, Menu, X } from "lucide-react";
import { nav, site } from "@/lib/site";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur shadow-[0_2px_20px_-8px_rgba(15,23,58,0.25)] py-2"
          : "bg-transparent py-4"
      }`}
    >
      <div className="container-x flex items-center justify-between gap-4">
        <a href="#top" className="flex items-center shrink-0">
          <span
            className={`rounded-lg transition-all ${
              scrolled ? "" : "bg-white/95 px-3 py-1.5 shadow-md"
            }`}
          >
            <Image
              src="/images/logo.png"
              alt="A&E NYC Plumbing"
              width={180}
              height={54}
              className="h-9 w-auto md:h-11"
              priority
            />
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-1">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`px-3.5 py-2 text-[15px] font-semibold rounded-md transition-colors ${
                scrolled
                  ? "text-navy-700 hover:text-red hover:bg-navy-50"
                  : "text-white/90 hover:text-white hover:bg-white/10"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={site.phoneHref}
            className={`hidden sm:flex items-center gap-2 font-bold text-[15px] transition-colors ${
              scrolled ? "text-navy-700 hover:text-red" : "text-white"
            }`}
          >
            <Phone className="h-4 w-4" />
            {site.phone}
          </a>
          <a
            href="#contact"
            className="hidden md:inline-flex items-center rounded-full bg-red px-5 py-2.5 text-sm font-bold text-white shadow-[0_8px_20px_-8px_rgba(225,29,42,0.8)] transition-all hover:bg-red-dark hover:-translate-y-0.5"
          >
            Free Quote
          </a>
          <button
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
            className={`lg:hidden grid place-items-center h-10 w-10 rounded-md ${
              scrolled ? "text-navy-700" : "text-white"
            }`}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      <div
        className={`lg:hidden fixed inset-x-0 top-[64px] bottom-0 bg-brand-dark/98 backdrop-blur-md transition-all duration-300 ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <nav className="container-x flex flex-col gap-1 pt-6">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="text-white/90 text-lg font-semibold py-3 border-b border-white/10"
            >
              {item.label}
            </a>
          ))}
          <a
            href={site.phoneHref}
            className="mt-6 flex items-center justify-center gap-2 rounded-full bg-red px-6 py-4 text-base font-bold text-white"
          >
            <Phone className="h-5 w-5" /> Call {site.phone}
          </a>
        </nav>
      </div>
    </header>
  );
}
