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

interface PricingSectionProps {
  onCtaClick: () => void;
}

const tiers = [
  {
    id: "free",
    name: "Free",
    tagline: "Get started with core AI capabilities",
    monthlyPrice: 0,
    annualPrice: 0,
    popular: false,
    cta: "Start Free",
    ctaNote: "Limited to first 100 accounts",
    features: [
      { label: "50 queries per month", highlighted: false },
      { label: "2 data sources", highlighted: false },
      { label: "AI skills library", highlighted: false },
      { label: "Community support", highlighted: false },
      { label: "1 team member", highlighted: false },
    ],
    allFeatures: [
      "50 queries/month",
      "2 data sources",
      "All AI skills",
      "1 concurrent conversation",
      "7-day session history",
      "PNG & JSON exports",
      "Community support",
      "1 team member",
    ],
  },
  {
    id: "growth",
    name: "Growth",
    tagline: "For teams scaling operations with AI",
    monthlyPrice: 49,
    annualPrice: 470,
    popular: true,
    cta: "Start Free Trial",
    ctaNote: "30% lifetime discount for first 100 paying customers",
    features: [
      { label: "500 queries per month", highlighted: false },
      { label: "5 data sources", highlighted: false },
      { label: "10 scheduled background jobs", highlighted: true },
      { label: "Email + chat support", highlighted: false },
      { label: "3 team members", highlighted: false },
      { label: "CSV & interactive exports", highlighted: false },
    ],
    allFeatures: [
      "500 queries/month",
      "5 data sources",
      "10 scheduled background jobs",
      "5 concurrent conversations",
      "30-day session history",
      "PNG, JSON, CSV & HTML exports",
      "Email support (48hr)",
      "3 team members",
      "Everything in Free",
    ],
  },
  {
    id: "business",
    name: "Business",
    tagline: "For enterprises with complex workflows",
    monthlyPrice: 199,
    annualPrice: 1910,
    popular: false,
    cta: "Contact Sales",
    ctaNote: "White-label options available",
    features: [
      { label: "5,000 queries per month", highlighted: false },
      { label: "Unlimited data sources", highlighted: false },
      { label: "50 scheduled background jobs", highlighted: true },
      { label: "Priority support + dedicated success manager", highlighted: false },
      { label: "10 team members", highlighted: false },
      { label: "API access", highlighted: false },
      { label: "White-label reports", highlighted: false },
      { label: "5 custom skills", highlighted: false },
      { label: "Advanced audit logging", highlighted: false },
      { label: "Role-based access control (RBAC)", highlighted: false },
    ],
    allFeatures: [
      "5,000 queries/month",
      "Unlimited data sources",
      "50 scheduled background jobs",
      "Unlimited conversations",
      "90-day session history",
      "All export formats + PDF & PowerPoint",
      "Priority email (24hr) + Slack channel",
      "10 team members",
      "API access (5,000 calls/month)",
      "White-label reports",
      "5 custom skills built for you",
      "SSO authentication",
      "Advanced audit logging",
      "Role-based access control",
      "Everything in Growth",
    ],
  },
];

const faqs = [
  {
    q: "Can I upgrade or downgrade anytime?",
    a: "Yes. Upgrades apply immediately with pro-rated billing. Downgrades take effect at the end of your billing cycle. Your data stays accessible throughout.",
  },
  {
    q: "What counts as a query?",
    a: "Each question or data request to the AI counts as one query. Follow-up questions within the same conversation thread don't consume additional queries.",
  },
  {
    q: "What are background jobs?",
    a: "Automated scripts that run on a schedule—reports, alerts, and data syncing that execute without manual work. Set them once and they run on your cadence.",
  },
  {
    q: "Do you offer enterprise contracts?",
    a: "Yes. Contact sales for volume discounts, custom SLAs, and dedicated infrastructure options tailored to your organization.",
  },
  {
    q: "What data sources do you support?",
    a: "PostgreSQL, MySQL, MongoDB, Shopify, Meta Ads, REST APIs, and 100+ more via Composio. See our Data Sources page for the full list.",
  },
];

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
          Pricing that scales with your operations
        </h2>
        <p className="text-muted-foreground text-center mt-3 max-w-xl mx-auto">
          From startups to ecommerce leaders. Choose the plan that fits your team—upgrade anytime.
        </p>

        {/* Early Adopter Callout */}
        <div className="mt-10 max-w-2xl mx-auto rounded-lg border border-primary/20 bg-primary/5 px-5 py-4 flex items-start gap-3">
          <Clock className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
          <p className="text-sm text-foreground">
            <span className="font-semibold">Early Adopter Offer:</span> First 100 paying customers get 30% off for life. Lock in your discount before June 30, 2026.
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
                  <Button
                    onClick={onCtaClick}
                    size="lg"
                    variant={tier.popular ? "default" : "outline"}
                    className={`w-full ${tier.popular ? "shadow-md shadow-primary/20" : ""}`}
                  >
                    {tier.cta}
                  </Button>
                  <p className="text-xs text-muted-foreground text-center">{tier.ctaNote}</p>
                  {(tier.id === "free" || tier.id === "growth") && (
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
          {[
            { icon: Shield, label: "SOC 2 Type II in progress" },
            { icon: Shield, label: "GDPR compliant" },
            { icon: Zap, label: "99.9% uptime SLA (Business)" },
          ].map(({ icon: Icon, label }) => (
            <span key={label} className="flex items-center gap-2">
              <Icon className="w-4 h-4 text-primary" /> {label}
            </span>
          ))}
        </div>

        <p className="text-center text-sm text-muted-foreground mt-3">
          Used by operations teams at <span className="font-medium text-foreground">Hitachi</span>
        </p>

        <p className="text-center text-sm font-medium text-foreground mt-6">
          Teams save 40+ hours/month on manual reporting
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
              <span className="font-semibold">Free Tier Closing Soon:</span> Only 100 free accounts available. Claim yours before we close signups.
            </p>
          </div>

          <p className="text-xs text-muted-foreground text-center">
            <GraduationCap className="w-3.5 h-3.5 inline mr-1" />
            50% discount for nonprofits • 100% free for students with valid .edu email
          </p>
        </div>
      </div>
    </section>
  );
};
