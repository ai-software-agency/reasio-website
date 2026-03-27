import { Button } from "@/components/ui/button";

interface BetaCTASectionProps {
  onCtaClick?: () => void;
}

export const BetaCTASection = ({ }: BetaCTASectionProps) => {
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

        <Button size="lg" asChild className="gap-2 shadow-md shadow-primary/20">
          <a href="https://app.reasio.ai/sign-up" target="_blank" rel="noopener noreferrer">
            Start Free — No credit card required
          </a>
        </Button>

        <p className="text-sm text-muted-foreground mt-4">
          Concierge setup available — we'll configure everything with you.
        </p>
      </div>
    </section>
  );
};
