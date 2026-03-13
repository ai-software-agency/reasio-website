import { Button } from "@/components/ui/button";
import { ArrowRight, Calendar, Star } from "lucide-react";

interface NewHeroSectionProps {
  onCtaClick: () => void;
}

export const NewHeroSection = ({ onCtaClick }: NewHeroSectionProps) => {
  return (
    <section id="hero" className="border-b border-border">
      <div className="max-w-5xl mx-auto px-6 md:px-8 py-20 md:py-32">
        <div className="max-w-3xl">
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-foreground mb-6 leading-[1.1]">
            <span className="block">Pre-built analytics expertise for your data.</span>
            <span className="block">Developer-first. Skills-first. No dashboards.</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-10 leading-relaxed">
            Connect your databases and APIs to get domain-specific analytical skills for SaaS, ecommerce, and marketing. Built for technical teams who value power over simplicity.
          </p>
          <div className="flex flex-col sm:flex-row items-start gap-4">
            <Button size="lg" onClick={onCtaClick} className="gap-2 shadow-md shadow-primary/20">
              <Calendar className="w-4 h-4" />
              Request Concierge Setup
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
              <span className="text-primary">→</span> What's my MRR growth over the last 6 months?
            </div>
            <div className="border-l-2 border-primary/30 pl-4 space-y-2">
              <div className="text-foreground">Analyzing Stripe subscription data...</div>
              <div className="text-muted-foreground text-xs">skills: [mrr_calculation, growth_trend, cohort_analysis]</div>
              <div className="mt-3 grid grid-cols-6 gap-1 items-end h-20">
                {[35, 42, 48, 55, 61, 72].map((h, i) => (
                  <div key={i} className="bg-primary/20 rounded-t" style={{ height: `${h}%` }}>
                    <div className="bg-primary rounded-t h-full opacity-60" />
                  </div>
                ))}
              </div>
              <div className="text-foreground mt-2">MRR grew <span className="text-primary font-semibold">+18.2%</span> over 6 months. Strongest growth in Month 5 (+11.4%).</div>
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
