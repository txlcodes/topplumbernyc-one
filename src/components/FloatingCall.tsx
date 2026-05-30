import { Phone } from "lucide-react";
import { site } from "@/lib/site";

export default function FloatingCall() {
  return (
    <a
      href={site.phoneHref}
      aria-label={`Call ${site.phone}`}
      className="lg:hidden fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full bg-red px-5 py-4 font-bold text-white shadow-[0_12px_30px_-8px_rgba(225,29,42,0.9)] active:scale-95 transition-transform"
    >
      <span className="absolute inset-0 rounded-full bg-red animate-ping opacity-30" />
      <Phone className="h-5 w-5 relative" />
      <span className="relative text-sm">Call Now</span>
    </a>
  );
}
