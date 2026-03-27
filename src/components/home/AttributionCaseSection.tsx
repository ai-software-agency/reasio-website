import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export const AttributionCaseSection = () => {
  const handleCtaClick = () => {
    if (window.Calendly) {
      window.Calendly.initPopupWidget({ url: 'https://calendly.com/bdeol2/quick-chat' });
    }
  };

  return (
    <section className="border-b border-border bg-muted/10">
      <div className="max-w-5xl mx-auto px-6 md:px-8 py-20 md:py-28">
        <h2 className="font-display text-2xl md:text-3xl font-medium text-foreground mb-12">
          Meta says your ROAS is 3.5x. Your bank account says break-even. Here's why.
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Problem */}
          <div className="border border-destructive/20 rounded-lg bg-destructive/5 p-6">
            <h3 className="font-display font-semibold text-foreground mb-3">The Problem</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Meta Ads Manager says: ROAS is 3.5x. Your bank account says: You're break-even. The disconnect? Last-click attribution lies.
            </p>
          </div>

          {/* Solution */}
          <div className="border border-primary/20 rounded-lg bg-primary/5 p-6">
            <h3 className="font-display font-semibold text-foreground mb-3">Reasio connects Shopify + Meta Ads</h3>
            <div className="border border-border rounded-lg bg-card font-mono text-sm p-5 space-y-3">
              <div className="text-muted-foreground">
                <span className="text-primary">→</span> "What's my true ROAS from Meta last month?"
              </div>
              <div className="border-t border-border pt-3 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Meta Reports:</span>
                  <span className="text-foreground">$12,450 → $43,200 = <span className="text-muted-foreground">3.47x ROAS</span></span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Actual (Shopify):</span>
                  <span className="text-foreground">$12,450 → $28,900 = <span className="text-primary font-medium">2.32x ROAS</span></span>
                </div>
                <div className="text-destructive font-semibold text-sm mt-1">
                  Gap: -$14,300 over-attribution
                </div>
              </div>
              <div className="border-t border-border pt-3 space-y-1.5">
                <div className="text-muted-foreground text-xs">
                  Best day: <span className="text-foreground">Thursday (6.97x ROAS)</span>
                </div>
                <div className="text-muted-foreground text-xs">
                  Action: <span className="text-foreground">Shift budget to midweek campaigns</span>
                </div>
                <div className="text-primary text-xs font-semibold mt-1">
                  Result: 40% improvement in true ROAS within 2 weeks
                </div>
              </div>
            </div>

            {/* Skills tags */}
            <div className="flex flex-wrap gap-1.5 mt-4">
              {["attribution", "roas_analysis", "shopify_orders", "meta_ads"].map((tag) => (
                <span key={tag} className="text-xs font-mono bg-muted text-muted-foreground rounded px-2 py-0.5">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="text-center mt-12">
          <Button size="lg" onClick={handleCtaClick} className="gap-2 shadow-md shadow-primary/20">
            See what Reasio finds in your account
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </section>
  );
};
