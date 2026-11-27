import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Services } from "@/components/sections/Services";
import { Ports } from "@/components/sections/Ports";
import { WhyUs } from "@/components/sections/WhyUs";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";
import { WhatsAppFab } from "@/components/WhatsAppFab";
import { IndiaPortsSection } from "@/components/sections/IndiaPortsSection";



const Index = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Ports />
      <WhyUs />
      <IndiaPortsSection />
      <Contact />
      <Footer />
      <WhatsAppFab />
    </>
  );
};

export default Index;