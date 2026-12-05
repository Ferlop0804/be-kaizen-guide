import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import HowItWorks from "@/components/HowItWorks";
import LabOutputs from "@/components/LabOutputs";
import Modules from "@/components/Modules";
import PricingSection from "@/components/PricingSection";
import ServicesSection from "@/components/ServicesSection";
import FAQSection from "@/components/FAQSection";
import FounderSection from "@/components/FounderSection";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

const Index = () => {
  const { hash } = useLocation();
  useEffect(() => {
    if (!hash) return;
    const t = setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "smooth" }), 100);
    return () => clearTimeout(t);
  }, [hash]);

  return (
    <div className="min-h-screen bg-background scroll-smooth">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <HowItWorks />
        <LabOutputs />
        <Modules />
        <PricingSection />
        <ServicesSection />
        <FAQSection />
        <FounderSection />
        <CTA />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
