import Image from "next/image";
import { Phone, Siren } from "lucide-react";
import { site } from "@/lib/site";
import Reveal from "./Reveal";

export default function EmergencyBand() {
  return (
    <section className="relative py-20 overflow-hidden bg-brand-dark">
      <Image
        src="/images/faucet-running.jpg"
        alt=""
        fill
        className="object-cover opacity-20"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-red-dark/95 to-red/80" />
      <div className="container-x relative">
        <Reveal className="flex flex-col lg:flex-row items-center justify-between gap-8 text-center lg:text-left">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 backdrop-blur">
              <Siren className="h-4 w-4 text-white" />
              <span className="text-sm font-bold uppercase tracking-wide text-white">
                Urgent Jobs
              </span>
            </div>
            <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl text-white">
              Burst pipe? Flooded floor?
              <br />
              We&apos;re available for emergency work.
            </h2>
            <p className="mt-4 text-lg text-white/85">
              Burst hot water units, water mains, blocked sewers and storm water
              lines — call now for immediate, effective plumbing solutions.
            </p>
          </div>
          <a
            href={site.phoneHref}
            className="group inline-flex shrink-0 items-center gap-3 rounded-full bg-white px-9 py-5 text-lg font-extrabold text-red shadow-2xl transition-all hover:-translate-y-1"
          >
            <Phone className="h-6 w-6 group-hover:animate-floaty" />
            {site.phone}
          </a>
        </Reveal>
      </div>
    </section>
  );
}
