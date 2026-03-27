import { Button } from "@/components/ui/button";
import { Calendar } from "lucide-react";

interface BetaCTASectionProps {
  onCtaClick?: () => void;
}

export const BetaCTASection = ({ onCtaClick }: BetaCTASectionProps) => {
  const handleCalendlyClick = () => {
    if (window.Calendly) {
      window.Calendly.initPopupWidget({ url: 'https://calendly.com/bdeol2/quick-chat' });
    } else if (onCtaClick) {
      onCtaClick();
    }
  };

  return (
    <section className="border-b border-border bg-primary/5">
      <div className="max-w-5xl mx-auto px-6 md:px-8 py-20 md:py-28 text-center">
        <h2 className="font-display text-2xl md:text-3xl font-medium text-foreground mb-4">
          Your data has answers. You just haven't asked yet.
        </h2>
        <p className="text-lg text-muted-foreground mb-10 max-w-2xl mx-auto">
          Connect your Shopify store, Meta Ads account, or database.
          Ask your first question. See what you've been missing.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button size="lg" asChild className="gap-2 shadow-md shadow-primary/20">
            <a href="https://app.reasio.ai/sign-up" target="_blank" rel="noopener noreferrer">
              Start Free — No credit card required
            </a>
          </Button>

          <Button size="lg" variant="outline" onClick={handleCalendlyClick} className="gap-2">
            <Calendar className="w-4 h-4" />
            Book a Consultation
          </Button>
        </div>

        <p className="text-sm text-muted-foreground mt-6">
          Not sure where to start? Book a 15-minute consultation and we'll configure everything with you.
        </p>
      </div>
    </section>
  );
};
