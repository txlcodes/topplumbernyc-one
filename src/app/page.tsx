import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import About from "@/components/About";
import Stats from "@/components/Stats";
import Services from "@/components/Services";
import EmergencyBand from "@/components/EmergencyBand";
import Process from "@/components/Process";
import Testimonials from "@/components/Testimonials";
import ServiceAreas from "@/components/ServiceAreas";
import Faq from "@/components/Faq";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import FloatingCall from "@/components/FloatingCall";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Stats />
        <Services />
        <EmergencyBand />
        <Process />
        <Testimonials />
        <ServiceAreas />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <FloatingCall />
    </>
  );
}
