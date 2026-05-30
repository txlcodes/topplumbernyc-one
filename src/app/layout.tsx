import type { Metadata } from "next";
import { Inter, Sora } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  weight: ["400", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title:
    "A&E NYC Plumbing | #1 Licensed Manhattan Plumber — 24/7 Emergency Service",
  description:
    "A&E NYC Plumbing is Manhattan's #1 licensed, insured & reasonably priced plumbing service. Drain, sewer, water heater, gas line & emergency plumbing in NYC. Free quotes — call (646) 392-7164.",
  keywords: [
    "NYC plumber",
    "Manhattan plumber",
    "emergency plumbing NYC",
    "licensed plumber New York",
    "drain repair NYC",
    "water heater installation Manhattan",
  ],
  openGraph: {
    title: "A&E NYC Plumbing | #1 Licensed Manhattan Plumber",
    description:
      "Reliable, honest, reasonably priced NYC plumbing. Licensed & insured. 24/7 emergency service in Manhattan.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${sora.variable}`}>
      <body>{children}</body>
    </html>
  );
}
