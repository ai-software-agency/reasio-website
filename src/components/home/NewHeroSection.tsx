import { Button } from "@/components/ui/button";
import { ArrowRight, Star } from "lucide-react";

interface NewHeroSectionProps {
  onCtaClick?: () => void;
}

export const NewHeroSection = ({ }: NewHeroSectionProps) => {
  return (
    <section id="hero" className="border-b border-border">
      <div className="max-w-5xl mx-auto px-6 md:px-8 py-20 md:py-32">
        <div className="max-w-3xl">
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-foreground mb-6 leading-[1.1]">
            <span className="block">Every data team rebuilds the same dashboards from scratch.</span>
            <span className="block">Yours shouldn't have to.</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-10 leading-relaxed">
            Reasio connects to your Shopify store, Meta Ads, and databases. Ask questions in plain English — "What's my true ROAS?" or "Which campaigns are losing money?" — and get answers with charts in seconds.
          </p>
          <div className="flex flex-col sm:flex-row items-start gap-4">
            <Button size="lg" asChild className="gap-2 shadow-md shadow-primary/20">
              <a href="https://app.reasio.ai/sign-up" target="_blank" rel="noopener noreferrer">
                Start Free — Limited Spots
              </a>
            </Button>
            <Button variant="outline" size="lg" className="gap-2 text-muted-foreground hover:text-foreground">
              Watch Demo (90s)
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Chat interface mockup */}
        <div className="mt-16 border border-border rounded-lg bg-card overflow-hidden shadow-sm">
          <div className="border-b border-border px-4 py-2.5 flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-destructive/40" />
            <div className="w-3 h-3 rounded-full bg-muted-foreground/20" />
            <div className="w-3 h-3 rounded-full bg-muted-foreground/20" />
            <span className="text-xs text-muted-foreground ml-2 font-mono">reasio — analyst</span>
          </div>
          <div className="p-6 space-y-4 font-mono text-sm">
            <div className="text-muted-foreground">
              <span className="text-primary">→</span> What's my true ROAS from Meta Ads last month?
            </div>
            <div className="border-l-2 border-primary/30 pl-4 space-y-2">
              <div className="text-foreground">Connecting Shopify + Meta Ads...</div>
              <div className="text-muted-foreground text-xs">skills: [attribution_analysis, true_roas, shopify_orders, meta_ads]</div>
              <div className="mt-3 space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-muted-foreground">Meta Reports:</span>
                  <span className="text-foreground">$12,450 → $43,200 = <span className="text-muted-foreground">3.47x ROAS</span></span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-muted-foreground">Actual (Shopify):</span>
                  <span className="text-foreground">$12,450 → $28,900 = <span className="text-primary font-semibold">2.32x ROAS</span></span>
                </div>
              </div>
              <div className="text-foreground mt-2">Gap: <span className="text-destructive font-semibold">-$14,300</span> over-attribution. Best day: Thursday (6.97x).</div>
            </div>
          </div>
        </div>

        <div className="mt-6 flex items-center gap-2 text-sm text-muted-foreground">
          <Star className="w-4 h-4 text-primary" />
          Used by data teams at fast-growing startups
        </div>
      </div>
    </section>
  );
};
