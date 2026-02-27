import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/sections/HeroSection";
import ServiciosSection from "@/components/sections/ServiciosSection";
import ComoFuncionaSection from "@/components/sections/ComoFuncionaSection";
import GaleriaSection from "@/components/sections/GaleriaSection";
import TestimoniosSection from "@/components/sections/TestimoniosSection";
import ContactoSection from "@/components/sections/ContactoSection";
import WhatsAppButton from "@/components/ui/WhatsAppButton";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <ServiciosSection />
        <ComoFuncionaSection />
        <GaleriaSection />
        <TestimoniosSection />
        <ContactoSection />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
