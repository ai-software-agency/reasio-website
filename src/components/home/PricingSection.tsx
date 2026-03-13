import { Button } from "@/components/ui/button";
import { Calendar, Check } from "lucide-react";

interface PricingSectionProps {
  onCtaClick: () => void;
}

const included = [
  "Unlimited queries",
  "All 20+ skills included",
  "All data sources supported",
  "Community support",
  "Export results",
  "Session history",
  "Concierge onboarding ($500 value)",
];

export const PricingSection = ({ onCtaClick }: PricingSectionProps) => {
  return (
    <section id="pricing" className="border-b border-border">
      <div className="max-w-5xl mx-auto px-6 md:px-8 py-20 md:py-28">
        <h2 className="font-display text-2xl md:text-3xl font-medium text-foreground mb-12 text-center">
          Simple pricing. Free during beta.
        </h2>

        <div className="max-w-md mx-auto border-2 border-primary/30 rounded-lg bg-card p-8 text-center shadow-lg shadow-primary/5">
          <h3 className="font-display text-xl font-semibold text-foreground mb-1">Free Beta Access ($0)</h3>
          <p className="text-sm text-muted-foreground mb-6">Everything included while in beta:</p>

          <ul className="space-y-3 text-left mb-8">
            {included.map((item) => (
              <li key={item} className="flex items-center gap-3 text-sm text-foreground">
                <Check className="w-5 h-5 text-primary flex-shrink-0" />
                {item}
              </li>
            ))}
          </ul>

          <Button size="lg" onClick={onCtaClick} className="gap-2 w-full shadow-md shadow-primary/20">
            <Calendar className="w-4 h-4" />
            Request Concierge Setup
          </Button>
          <p className="text-xs text-muted-foreground mt-3">No credit card required. We'll help you get set up.</p>
        </div>

        <p className="text-sm text-muted-foreground text-center mt-8 max-w-lg mx-auto">
          Coming soon: Pro ($49/mo) and Enterprise (custom pricing). Early beta users get <span className="font-medium text-foreground">50% lifetime discount</span> when we launch paid tiers. Lock in your discount — join beta now.
        </p>
      </div>
    </section>
  );
};
