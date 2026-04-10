import Hero from "@/components/sections/Hero";
import StatsBar from "@/components/sections/StatsBar";
import ServicesGrid from "@/components/sections/ServicesGrid";
import DoctorsSection from "@/components/sections/DoctorsSection";
import InsuranceSection from "@/components/sections/InsuranceSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import CareCreditBanner from "@/components/sections/CareCreditBanner";
import ContactSection from "@/components/sections/ContactSection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <StatsBar />
      <ServicesGrid />
      <DoctorsSection />
      <InsuranceSection />
      <TestimonialsSection />
      <CareCreditBanner />
      <ContactSection />
    </>
  );
}
