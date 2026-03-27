import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import {
  Check,
  Clock,
  Shield,
  ChevronDown,
  Zap,
  Info,
  Star,
  BadgeCheck,
  GraduationCap,
} from "lucide-react";
import yaml from "js-yaml";
import pricingRaw from "@/data/pricing.yaml?raw";

interface PricingSectionProps {
  onCtaClick: () => void;
}

// Parse YAML once at module level
const pricingData = yaml.load(pricingRaw) as any;

const section = pricingData.section;
const callouts = pricingData.callouts;
const trustBadges: string[] = pricingData.trust_badges;

const tiers = pricingData.tiers.map((t: any) => ({
  id: t.id,
  name: t.name,
  tagline: t.tagline,
  monthlyPrice: t.price.monthly,
  annualPrice: t.price.annual,
  popular: t.popular ?? false,
  cta: t.cta,
  ctaNote: t.cta_note ?? "",
  noCreditCard: t.no_credit_card ?? false,
  features: (t.display_features ?? []).map((f: any) => ({
    label: f.label,
    highlighted: f.highlighted ?? false,
  })),
  allFeatures: (t.display_all_features ?? []) as string[],
}));

const faqs = (pricingData.pricing_faq ?? []).map((f: any) => ({
  q: f.question,
  a: f.answer,
}));

export const PricingSection = ({ onCtaClick }: PricingSectionProps) => {
  const [annual, setAnnual] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const formatPrice = (tier: (typeof tiers)[0]) => {
    if (tier.monthlyPrice === 0) return "0";
    if (annual) return Math.round(tier.annualPrice / 12).toString();
    return tier.monthlyPrice.toString();
  };

  const annualSavings = (tier: (typeof tiers)[0]) => {
    if (tier.monthlyPrice === 0) return null;
    return tier.monthlyPrice * 12 - tier.annualPrice;
  };

  return (
    <section id="pricing" className="border-b border-border">
      <div className="max-w-6xl mx-auto px-6 md:px-8 py-20 md:py-28">
        {/* Header */}
        <h2 className="font-display text-2xl md:text-3xl font-medium text-foreground text-center">
          {section.headline}
        </h2>
        <p className="text-muted-foreground text-center mt-3 max-w-xl mx-auto">
          {section.subheadline}
        </p>

        {/* Early Adopter Callout */}
        <div className="mt-10 max-w-2xl mx-auto rounded-lg border border-primary/20 bg-primary/5 px-5 py-4 flex items-start gap-3">
          <Clock className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
          <p className="text-sm text-foreground">
            <span className="font-semibold">Early Adopter Offer:</span> {callouts.early_adopter}
          </p>
        </div>

        {/* Billing Toggle */}
        <div className="flex items-center justify-center gap-3 mt-10">
          <span className={`text-sm font-medium ${!annual ? "text-foreground" : "text-muted-foreground"}`}>Monthly</span>
          <button
            onClick={() => setAnnual(!annual)}
            className={`relative w-12 h-6 rounded-full transition-colors ${annual ? "bg-primary" : "bg-border"}`}
            aria-label="Toggle annual billing"
          >
            <span
              className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-primary-foreground shadow transition-transform ${annual ? "translate-x-6" : ""}`}
            />
          </button>
          <span className={`text-sm font-medium ${annual ? "text-foreground" : "text-muted-foreground"}`}>
            Annual <span className="text-primary font-semibold">Save 20%</span>
          </span>
        </div>

        {/* Tier Cards */}
        <div className="grid md:grid-cols-3 gap-6 mt-10">
          {tiers.map((tier) => {
            const features = showAll ? tier.allFeatures.map((f) => ({ label: f, highlighted: f.includes("scheduled background jobs") })) : tier.features;
            const savings = annualSavings(tier);

            return (
              <Card
                key={tier.id}
                className={`relative flex flex-col transition-shadow hover:shadow-lg ${
                  tier.popular
                    ? "border-2 border-primary shadow-md shadow-primary/10"
                    : "border border-border"
                }`}
              >
                {tier.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-xs font-semibold px-3 py-1 rounded-full flex items-center gap-1">
                    <Star className="w-3 h-3" /> Most Popular
                  </div>
                )}

                <CardHeader className="pb-2 pt-8">
                  <h3 className="font-display text-lg font-semibold text-foreground">{tier.name}</h3>
                  <p className="text-sm text-muted-foreground">{tier.tagline}</p>
                  <div className="mt-4 flex items-baseline gap-1">
                    <span className="text-4xl font-display font-bold text-foreground">${formatPrice(tier)}</span>
                    <span className="text-muted-foreground text-sm">/month</span>
                  </div>
                  {annual && savings ? (
                    <p className="text-xs text-primary font-medium mt-1">Save ${savings}/year</p>
                  ) : null}
                </CardHeader>

                <CardContent className="flex-1 pt-2">
                  <ul className="space-y-2.5">
                    {features.map((f) => (
                      <li key={f.label} className="flex items-start gap-2 text-sm text-foreground">
                        <Check className={`w-4 h-4 mt-0.5 flex-shrink-0 ${f.highlighted ? "text-primary" : "text-muted-foreground"}`} />
                        <span className={f.highlighted ? "font-semibold" : ""}>
                          {f.label}
                          {f.highlighted && (
                            <span className="inline-flex ml-1 group relative">
                              <Info className="w-3.5 h-3.5 text-muted-foreground inline" />
                              <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:block bg-foreground text-background text-xs rounded px-3 py-2 w-52 text-center shadow-lg z-10">
                                Automate reports, alerts, and data syncing—runs on your schedule without manual work.
                              </span>
                            </span>
                          )}
                        </span>
                      </li>
                    ))}
                  </ul>
                </CardContent>

                <CardFooter className="flex-col gap-2 pt-4">
                  {tier.cta === "Contact Sales" ? (
                    <Button
                      onClick={onCtaClick}
                      size="lg"
                      variant={tier.popular ? "default" : "outline"}
                      className={`w-full ${tier.popular ? "shadow-md shadow-primary/20" : ""}`}
                    >
                      {tier.cta}
                    </Button>
                  ) : (
                    <Button
                      asChild
                      size="lg"
                      variant={tier.popular ? "default" : "outline"}
                      className={`w-full ${tier.popular ? "shadow-md shadow-primary/20" : ""}`}
                    >
                      <a href="https://app.reasio.ai/sign-up" target="_blank" rel="noopener noreferrer">
                        {tier.cta}
                      </a>
                    </Button>
                  )}
                  <p className="text-xs text-muted-foreground text-center">{tier.ctaNote}</p>
                  {tier.noCreditCard && (
                    <span className="inline-flex items-center gap-1 text-xs text-muted-foreground mt-1">
                      <BadgeCheck className="w-3.5 h-3.5" /> No credit card required
                    </span>
                  )}
                </CardFooter>
              </Card>
            );
          })}
        </div>

        {/* Feature toggle */}
        <div className="text-center mt-6">
          <button onClick={() => setShowAll(!showAll)} className="text-sm text-primary hover:underline font-medium">
            {showAll ? "Show popular features" : "Show all features"}
          </button>
        </div>

        {/* Trust Badges */}
        <div className="flex flex-wrap justify-center gap-6 mt-14 text-sm text-muted-foreground">
          {trustBadges.map((label, i) => {
            const Icon = i < 2 ? Shield : Zap;
            return (
              <span key={label} className="flex items-center gap-2">
                <Icon className="w-4 h-4 text-primary" /> {label}
              </span>
            );
          })}
        </div>

        <p className="text-center text-sm text-muted-foreground mt-3">
          {section.social_proof}
        </p>

        <p className="text-center text-sm font-medium text-foreground mt-6">
          {section.metric}
        </p>

        {/* FAQ */}
        <div className="max-w-2xl mx-auto mt-16">
          <h3 className="font-display text-xl font-medium text-foreground text-center mb-6">
            Frequently asked questions
          </h3>
          <div className="space-y-2">
            {faqs.map((faq, i) => (
              <Collapsible key={i} open={openFaq === i} onOpenChange={(open) => setOpenFaq(open ? i : null)}>
                <CollapsibleTrigger className="flex items-center justify-between w-full text-left px-4 py-3 rounded-lg hover:bg-muted/50 transition-colors text-sm font-medium text-foreground">
                  {faq.q}
                  <ChevronDown className={`w-4 h-4 text-muted-foreground transition-transform ${openFaq === i ? "rotate-180" : ""}`} />
                </CollapsibleTrigger>
                <CollapsibleContent className="px-4 pb-3 text-sm text-muted-foreground">
                  {faq.a}
                </CollapsibleContent>
              </Collapsible>
            ))}
          </div>
        </div>

        {/* Bottom callouts */}
        <div className="mt-14 max-w-2xl mx-auto space-y-4">
          <div className="rounded-lg border border-border bg-muted/30 px-5 py-4 flex items-start gap-3">
            <Zap className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
            <p className="text-sm text-foreground">
              <span className="font-semibold">Free Tier Closing Soon:</span> {callouts.free_closing}
            </p>
          </div>

          <p className="text-xs text-muted-foreground text-center">
            <GraduationCap className="w-3.5 h-3.5 inline mr-1" />
            {callouts.discounts_note}
          </p>
        </div>
      </div>
    </section>
  );
};
