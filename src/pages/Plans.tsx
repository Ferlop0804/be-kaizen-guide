import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PricingSection from "@/components/PricingSection";
import ServicesSection from "@/components/ServicesSection";

const Plans = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <main className="pt-16">
      <PricingSection />
      <ServicesSection />
    </main>
    <Footer />
  </div>
);

export default Plans;
