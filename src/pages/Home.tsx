import { NewNavbar } from "@/components/home/NewNavbar";
import { NewHeroSection } from "@/components/home/NewHeroSection";
import { NewProblemSection } from "@/components/home/NewProblemSection";
import { SkillsSection } from "@/components/home/SkillsSection";
import { NewHowItWorks } from "@/components/home/NewHowItWorks";
import { DataSourcesSection } from "@/components/home/DataSourcesSection";
import { LiveDataSection } from "@/components/home/LiveDataSection";
import { AttributionCaseSection } from "@/components/home/AttributionCaseSection";
import { DeveloperSection } from "@/components/home/DeveloperSection";
import { ComparisonSection } from "@/components/home/ComparisonSection";
import { PricingSection } from "@/components/home/PricingSection";
import { BetaCTASection } from "@/components/home/BetaCTASection";
import { NewFooter } from "@/components/home/NewFooter";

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
      <NewNavbar onCtaClick={openCalendly} />
      <div className="h-20" />

      <NewHeroSection onCtaClick={openCalendly} />
      <NewProblemSection />
      <SkillsSection onCtaClick={openCalendly} />
      <NewHowItWorks />
      <DataSourcesSection />
      <LiveDataSection />
      <AttributionCaseSection />
      <DeveloperSection />
      <ComparisonSection />
      <PricingSection onCtaClick={openCalendly} />
      <BetaCTASection onCtaClick={openCalendly} />
      <NewFooter />
    </div>
  );
};

export default Home;
