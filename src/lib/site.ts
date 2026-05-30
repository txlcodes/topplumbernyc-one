export const site = {
  name: "A&E NYC Plumbing",
  phone: "(646) 392-7164",
  phoneHref: "tel:+16463927164",
  email: "support@topplumbernyc.com",
  address: "40 Fulton Street, New York, NY 10038",
  hours: "Monday – Sunday · 9am – 9pm",
  rating: "5.0",
  tagline: "#1 Licensed Manhattan Plumber",
};

export const nav = [
  { label: "Services", href: "#services" },
  { label: "Why Us", href: "#why" },
  { label: "Process", href: "#process" },
  { label: "Reviews", href: "#reviews" },
  { label: "Areas", href: "#areas" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export type Service = {
  title: string;
  desc: string;
  icon: string;
};

export const services: Service[] = [
  {
    title: "Drain & Sewer Repair",
    desc: "Clogged, slow or backed-up drains and sewer lines cleared fast with camera diagnostics.",
    icon: "Waves",
  },
  {
    title: "Emergency Plumbing",
    desc: "Burst pipes, floods and leaks — rapid response across Manhattan, day or night.",
    icon: "Siren",
  },
  {
    title: "Water Heater Installation",
    desc: "Repair, replacement and new tankless hot water heaters from trusted brands.",
    icon: "Flame",
  },
  {
    title: "Leak Detection",
    desc: "Pinpoint hidden leaks behind walls and under floors before they cause damage.",
    icon: "Droplets",
  },
  {
    title: "Gas Line Repair & Install",
    desc: "Licensed gas line installation, repair and certification done to code.",
    icon: "Gauge",
  },
  {
    title: "Faucet & Fixtures",
    desc: "Faucet, sink and fixture repair or installation with a clean, lasting finish.",
    icon: "ShowerHead",
  },
  {
    title: "Toilet Repair",
    desc: "Running, clogged or leaking toilets fixed or replaced same-day.",
    icon: "Wrench",
  },
  {
    title: "Kitchen & Bath Remodel",
    desc: "Full kitchen and bathroom plumbing for renovations and new installs.",
    icon: "Bath",
  },
  {
    title: "Pipe & Re-Piping",
    desc: "Piping, re-piping and water line repair for old and new buildings alike.",
    icon: "Pipette",
  },
  {
    title: "Water Filtration",
    desc: "Water filter and purification systems for cleaner, healthier water.",
    icon: "Filter",
  },
  {
    title: "Garbage Disposal",
    desc: "Disposal repair and installation to keep your kitchen running smoothly.",
    icon: "Recycle",
  },
  {
    title: "Water Pressure Repair",
    desc: "Diagnose and fix low or fluctuating water pressure throughout the home.",
    icon: "Activity",
  },
];

export const stats = [
  { value: "25+", label: "Years Serving NYC" },
  { value: "12k+", label: "Jobs Completed" },
  { value: "5.0", label: "Average Rating" },
  { value: "24/7", label: "Emergency Response" },
];

export const reasons = [
  "Fully licensed & insured Master Plumbers",
  "Honest, upfront pricing — free quotes & references",
  "Fast turnaround that works within your schedule",
  "Friendly drain & sewer repair experts",
  "Residential & commercial specialists",
  "Clean, respectful, on-time service every visit",
];

export const process = [
  {
    step: "01",
    title: "Call or Request a Quote",
    desc: "Tell us what's wrong. We listen, advise, and book a time that suits you — same-day available.",
  },
  {
    step: "02",
    title: "On-Site Diagnosis",
    desc: "A licensed plumber inspects the issue and explains exactly what's needed before any work begins.",
  },
  {
    step: "03",
    title: "Upfront, Honest Quote",
    desc: "You get a clear, fair price with no surprises and no pressure. References available on request.",
  },
  {
    step: "04",
    title: "Expert Repair & Clean-Up",
    desc: "We fix it right the first time, tidy up, and stand behind every job we do.",
  },
];

export const testimonials = [
  {
    name: "Maria S.",
    area: "Financial District",
    text: "Called A&E for a burst pipe at 11pm and they were here within the hour. Professional, fast, and the price was exactly what they quoted. Lifesavers.",
  },
  {
    name: "David R.",
    area: "Upper East Side",
    text: "Replaced our old water heater with a tankless unit. The plumber explained every option and never pushed the expensive one. Honest people — rare in NYC.",
  },
  {
    name: "Jennifer L.",
    area: "Tribeca",
    text: "Hidden leak behind the kitchen wall that two other companies couldn't find. A&E located it in 20 minutes. Clean work and friendly from start to finish.",
  },
  {
    name: "Anthony C.",
    area: "Chelsea",
    text: "Used them for a full bathroom remodel. On time every day, respectful of the apartment, and the plumbing is flawless. Highly recommend.",
  },
];

export const areas = [
  "Financial District",
  "Tribeca",
  "SoHo",
  "Chelsea",
  "Greenwich Village",
  "Midtown",
  "Upper East Side",
  "Upper West Side",
  "Harlem",
  "Lower East Side",
  "Murray Hill",
  "Hell's Kitchen",
];

export const faqs = [
  {
    q: "Are you licensed and insured?",
    a: "Yes. A&E NYC Plumbing is a fully licensed and insured plumbing company operating in New York City. We adhere to all NYC and government regulations, and references are available on request.",
  },
  {
    q: "Do you offer emergency plumbing service?",
    a: "Absolutely. We handle burst pipes, major leaks, blocked sewers, water main issues and more — 7 days a week with fast turnaround that works within your schedule.",
  },
  {
    q: "How much will my repair cost?",
    a: "Every job starts with a free quote and an honest, upfront price after we diagnose the issue on-site. No hidden fees and no pressure — just a fair price before any work begins.",
  },
  {
    q: "What areas of NYC do you cover?",
    a: "We serve all of Manhattan and the surrounding boroughs, including the Financial District, Tribeca, Chelsea, Midtown, the Upper East and West Sides, Harlem and more.",
  },
  {
    q: "Do you handle both residential and commercial jobs?",
    a: "Yes. We provide the best residential and commercial plumbing solutions in NYC, from a single faucet repair to full building re-piping and remodels.",
  },
];
