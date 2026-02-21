import { Button } from "@/components/ui/button";
import { ArrowRight, Activity, Zap, TrendingUp } from "lucide-react";
import { SectionHeader } from "./SectionHeader";

interface ProductCardProps {
  icon: React.ReactNode;
  headline: string;
  copy: string[];
  useCases: string[];
  proofPoint: string;
  ctaLabel: string;
  ctaHref?: string;
  ctaExternal?: boolean;
  onCtaClick?: () => void;
}

const ProductCard = ({ icon, headline, copy, useCases, proofPoint, ctaLabel, ctaHref, ctaExternal, onCtaClick }: ProductCardProps) => (
  <div className="border border-border rounded bg-card p-8 flex flex-col h-full">
    <div className="mb-4">{icon}</div>
    <h3 className="font-semibold text-foreground text-lg mb-4">{headline}</h3>
    <div className="space-y-3 mb-6 flex-1">
      {copy.map((paragraph, i) => (
        <p key={i} className="text-sm text-muted-foreground leading-relaxed">{paragraph}</p>
      ))}
    </div>
    <ul className="space-y-1.5 mb-6">
      {useCases.map((item, i) => (
        <li key={i} className="text-sm text-muted-foreground">• {item}</li>
      ))}
    </ul>
    <p className="text-xs text-foreground font-medium mb-6 border-l-2 border-primary pl-3">{proofPoint}</p>
    {ctaHref ? (
      <Button asChild variant="outline" className="gap-2 w-fit">
        <a href={ctaHref} target={ctaExternal ? "_blank" : undefined} rel={ctaExternal ? "noopener noreferrer" : undefined}>
          {ctaLabel}
          <ArrowRight className="w-4 h-4" />
        </a>
      </Button>
    ) : (
      <Button variant="outline" className="gap-2 w-fit" onClick={onCtaClick}>
        {ctaLabel}
        <ArrowRight className="w-4 h-4" />
      </Button>
    )}
  </div>
);

export const ProductShowcase = ({ onDemoClick }: { onDemoClick?: () => void }) => {
  return (
    <section className="border-t border-border">
      <div className="max-w-5xl mx-auto px-6 md:px-8 py-20 md:py-28">
        <SectionHeader
          title="One platform. Three solutions."
          subtitle="Built on unified operational reasoning. Applied to different domains."
        />

        <div className="grid md:grid-cols-3 gap-6">
          <ProductCard
            icon={<Activity className="w-6 h-6 text-foreground/70" strokeWidth={1.5} />}
            headline="Build dashboards from streaming data. In English."
            copy={[
              "Your factory has MQTT sensors. Your warehouse runs Kafka. Your ops team has questions.",
              "Point JustinX at your broker. Ask in English:",
              "'Alert me when Line 3 temps exceed 80°C for more than 5 minutes.'",
              "Dashboard appears. Alerts configured. Done.",
              "Works with MQTT, Kafka, and the AI tools you already use (Claude Code, Cursor, Lovable).",
            ]}
            useCases={[
              "Manufacturing line monitoring",
              "Industrial IoT sensor networks",
              "Fleet & logistics tracking",
              "Smart building operations",
            ]}
            proofPoint="60-second MQTT dashboard. No infrastructure setup."
            ctaLabel="See How JustinX Works"
            ctaHref="https://justinx.ai/login"
            ctaExternal
          />
          <ProductCard
            icon={<Zap className="w-6 h-6 text-foreground/70" strokeWidth={1.5} />}
            headline="Predict charger failures before they happen."
            copy={[
              "Your EV charging network generates thousands of MQTT messages per minute.",
              "Converter efficiency drops. Cable temps creep up. Insulation resistance weakens.",
              "By the time you notice, the charger's already down.",
              "Reasio Energy watches your OCPP telemetry and detects patterns 11 days before failure.",
              "One ops manager. 200 chargers. No engineering team required.",
            ]}
            useCases={[
              "OCPP/MQTT charger monitoring",
              "Predictive degradation detection",
              "Network-wide health dashboards",
              "Maintenance optimization",
            ]}
            proofPoint="Detected degradation 11 days early across 200+ chargers."
            ctaLabel="Request Energy Demo"
            onCtaClick={onDemoClick}
          />
          <ProductCard
            icon={<TrendingUp className="w-6 h-6 text-foreground/70" strokeWidth={1.5} />}
            headline="Your ads say winning. Your bank says losing. See the truth."
            copy={[
              "Ad platforms track clicks and conversions. They don't track your actual costs: product, shipping, returns, fees, taxes.",
              "Result? You think you're profitable. You're not.",
              "Reasio Commerce connects your real costs to your revenue. See true profit by product, by channel, by campaign.",
              "No spreadsheets. No guessing. No surprises when you check your bank account.",
            ]}
            useCases={[
              "True profit by SKU & campaign",
              "Multi-channel reconciliation",
              "Ad spend vs. actual margin",
              "Real-time profitability tracking",
            ]}
            proofPoint="See your actual profit margin, not what ad platforms want you to see."
            ctaLabel="Request Commerce Demo"
            onCtaClick={onDemoClick}
          />
        </div>
      </div>
    </section>
  );
};
