const items = [
  "Licensed Master Plumbers",
  "24/7 Emergency Response",
  "Free On-Site Quotes",
  "Honest Upfront Pricing",
  "Residential & Commercial",
  "Serving All of Manhattan",
  "Same-Day Service",
  "Fully Insured",
];

export default function Marquee() {
  return (
    <div className="bg-brand py-4 overflow-hidden">
      <div className="flex w-max animate-marquee">
        {[...items, ...items].map((item, i) => (
          <div key={i} className="flex items-center shrink-0">
            <span className="px-7 text-sm font-bold uppercase tracking-wider text-white/90">
              {item}
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-red" />
          </div>
        ))}
      </div>
    </div>
  );
}
