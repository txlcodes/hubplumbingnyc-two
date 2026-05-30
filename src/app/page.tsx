import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ServiceStrip from "@/components/ServiceStrip";
import RedCarpet from "@/components/RedCarpet";
import Services from "@/components/Services";
import About from "@/components/About";
import Stats from "@/components/Stats";
import Steps from "@/components/Steps";
import Testimonials from "@/components/Testimonials";
import Areas from "@/components/Areas";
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
        <ServiceStrip />
        <RedCarpet />
        <Services />
        <About />
        <Stats />
        <Steps />
        <Testimonials />
        <Areas />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <FloatingCall />
    </>
  );
}
