import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/Hero";
import Services from "@/components/sections/Services";
import Machinery from "@/components/sections/Machinery";
import Trainers from "@/components/sections/Trainers";
import Transformations from "@/components/sections/Transformations";
import Pricing from "@/components/sections/Pricing";
import Supplements from "@/components/sections/Supplements";
import BMICalculator from "@/components/sections/BMICalculator";
import Testimonials from "@/components/sections/Testimonials";
import Enquiry from "@/components/sections/Enquiry";
import Footer from "@/components/sections/Footer";
import FloatingWhatsApp from "@/components/sections/FloatingWhatsApp";

export default function Home() {
  return (
    <main className="min-h-screen bg-black">
      <Navbar />
      <Hero />
      <Services />
      <Machinery />
      <Trainers />
      <Transformations />
      <Pricing />
      <Supplements />
      <BMICalculator />
      <Testimonials />
      <Enquiry />
      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
