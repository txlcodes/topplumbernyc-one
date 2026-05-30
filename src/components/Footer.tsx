import Image from "next/image";
import { Phone, Mail, MapPin, Clock, Star } from "lucide-react";
import { site, nav, services } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="bg-brand-dark text-white/70 border-t border-white/10">
      <div className="container-x py-16 grid md:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <span className="inline-block rounded-lg bg-white px-3 py-2">
            <Image
              src="/images/logo.png"
              alt="A&E NYC Plumbing"
              width={170}
              height={50}
              className="h-10 w-auto"
            />
          </span>
          <p className="mt-5 text-sm leading-relaxed">
            Manhattan&apos;s #1 licensed, insured and reasonably priced plumbing
            service. Reliable, honest work — done right the first time.
          </p>
          <div className="mt-5 flex items-center gap-1.5">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="h-4 w-4 fill-red text-red" />
            ))}
            <span className="ml-1 text-sm font-semibold text-white">
              {site.rating} Rated
            </span>
          </div>
        </div>

        <div>
          <h4 className="text-white text-base font-bold">Quick Links</h4>
          <ul className="mt-5 space-y-3 text-sm">
            {nav.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="hover:text-red transition-colors">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white text-base font-bold">Popular Services</h4>
          <ul className="mt-5 space-y-3 text-sm">
            {services.slice(0, 6).map((s) => (
              <li key={s.title}>
                <a href="#services" className="hover:text-red transition-colors">
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white text-base font-bold">Contact</h4>
          <ul className="mt-5 space-y-4 text-sm">
            <li className="flex items-start gap-3">
              <Phone className="h-4 w-4 mt-0.5 text-red shrink-0" />
              <a href={site.phoneHref} className="hover:text-red transition-colors">
                {site.phone}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <Mail className="h-4 w-4 mt-0.5 text-red shrink-0" />
              <a
                href={`mailto:${site.email}`}
                className="hover:text-red transition-colors break-all"
              >
                {site.email}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="h-4 w-4 mt-0.5 text-red shrink-0" />
              <span>{site.address}</span>
            </li>
            <li className="flex items-start gap-3">
              <Clock className="h-4 w-4 mt-0.5 text-red shrink-0" />
              <span>{site.hours}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <p>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <p>Licensed &amp; Insured · Serving Manhattan &amp; NYC</p>
        </div>
      </div>
    </footer>
  );
}
