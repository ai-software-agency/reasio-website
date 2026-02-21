import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/home/HeroSection";
import { ProblemSection } from "@/components/home/ProblemSection";
import { SolutionSection } from "@/components/home/SolutionSection";
import { ProductShowcase } from "@/components/home/ProductShowcase";
import { HowItWorks } from "@/components/home/HowItWorks";
import { IndustriesSection } from "@/components/home/IndustriesSection";
import { CustomerLogos } from "@/components/home/CustomerLogos";
import { WhyReasio } from "@/components/home/WhyReasio";
import { FinalCTA } from "@/components/home/FinalCTA";
import { HomeFooter } from "@/components/home/HomeFooter";

declare global {
  interface Window {
    Calendly?: {
      initPopupWidget: (options: { url: string }) => void;
    };
  }
}

const openCalendly = () => {
  if (window.Calendly) {
    window.Calendly.initPopupWidget({ url: 'https://calendly.com/bdeol2/quick-chat' });
  }
};

const Home = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar onCtaClick={openCalendly} />
      <div className="h-20" />

      <HeroSection />
      <ProblemSection />
      <SolutionSection />
      <ProductShowcase onDemoClick={openCalendly} />
      <HowItWorks />
      <IndustriesSection />
      <CustomerLogos />
      <WhyReasio />
      <FinalCTA onDemoClick={openCalendly} />
      <HomeFooter />
    </div>
  );
};

export default Home;
