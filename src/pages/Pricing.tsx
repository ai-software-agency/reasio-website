import { useState, useMemo } from "react";
import { NewNavbar } from "@/components/home/NewNavbar";
import { NewFooter } from "@/components/home/NewFooter";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Switch } from "@/components/ui/switch";
import { Check, X, Zap, Users, Database, Clock, BarChart3, Shield, Palette, Code, Headphones, ChevronDown } from "lucide-react";
import yaml from "js-yaml";
import pricingRaw from "@/data/pricing.yaml?raw";

const pricingData = yaml.load(pricingRaw) as any;

const featureIcons: Record<string, React.ReactNode> = {
  queries_per_month: <Zap className="w-4 h-4" />,
  data_sources: <Database className="w-4 h-4" />,
  team_members: <Users className="w-4 h-4" />,
  scheduled_tasks: <Clock className="w-4 h-4" />,
  api_access: <Code className="w-4 h-4" />,
  white_label: <Palette className="w-4 h-4" />,
  custom_skills: <BarChart3 className="w-4 h-4" />,
  support_level: <Headphones className="w-4 h-4" />,
};

const featureLabels: Record<string, string> = {
  queries_per_month: "Queries / month",
  data_sources: "Data Sources",
  team_members: "Team Members",
  scheduled_tasks: "Scheduled Tasks",
  api_access: "API Access",
  white_label: "White-Label Reports",
  custom_skills: "Custom Skills",
  support_level: "Support Level",
};

const tierFeatures: Record<string, string[]> = {
  free: [
    "50 queries/month",
    "2 data sources (Shopify + 1)",
    "1 user",
    "7-day history",
    "Community support",
    "All e-commerce skills",
  ],
  growth: [
    "500 queries/month (10× Free)",
    "5 data sources (Shopify + Meta + 3 more)",
    "3 team members",
    "30-day history",
    "10 scheduled reports",
    "Email support (48hr)",
  ],
  business: [
    "5,000 queries/month (10× Growth)",
    "Unlimited data sources",
    "10 team members",
    "White-label reports 🎨",
    "API access 🔌",
    "5 custom skills built for you",
    "Priority Slack support",
  ],
};

const openCalendly = () => {
  if ((window as any).Calendly) {
    (window as any).Calendly.initPopupWidget({ url: "https://calendly.com/reasio/concierge-setup" });
  }
};

const Pricing = () => {
  const [annual, setAnnual] = useState(false);
  const [compareOpen, setCompareOpen] = useState(false);
  const tiers = pricingData.tiers;
  const matrix = pricingData.feature_matrix;
  const faq = pricingData.pricing_faq;

  const getPrice = (tier: any) => {
    if (tier.id === "free") return { display: "0", period: "/month" };
    const monthly = tier.price.monthly;
    const annualMonthly = Math.round(tier.price.annual / 12);
    return annual
      ? { display: String(annualMonthly), period: "/month", billed: `$${tier.price.annual} billed annually` }
      : { display: String(monthly), period: "/month" };
  };

  return (
    <div className="min-h-screen bg-background">
      <NewNavbar onCtaClick={openCalendly} />

      {/* Hero */}
      <section className="pt-32 pb-16 px-4 text-center">
        <div className="max-w-3xl mx-auto space-y-6">
          <Badge variant="secondary" className="text-sm px-4 py-1.5 font-medium">
            🔥 First 100 customers get 30% lifetime discount
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight font-[family-name:var(--font-display)] text-foreground">
            Simple, Transparent Pricing
          </h1>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto">
            Start free. Scale as you grow. Built for e-commerce.
          </p>

          {/* Toggle */}
          <div className="flex items-center justify-center gap-3 pt-4">
            <span className={`text-sm font-medium ${!annual ? "text-foreground" : "text-muted-foreground"}`}>Monthly</span>
            <Switch checked={annual} onCheckedChange={setAnnual} />
            <span className={`text-sm font-medium ${annual ? "text-foreground" : "text-muted-foreground"}`}>Annual</span>
            {annual && (
              <Badge className="bg-green-100 text-green-700 border-green-200 dark:bg-green-900/30 dark:text-green-400 dark:border-green-800 text-xs">
                Save 20%
              </Badge>
            )}
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="px-4 pb-20">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          {tiers.map((tier: any) => {
            const price = getPrice(tier);
            const isGrowth = tier.id === "growth";
            const features = tierFeatures[tier.id] || [];

            return (
              <Card
                key={tier.id}
                className={`relative transition-all duration-300 hover:-translate-y-1 ${
                  isGrowth
                    ? "border-primary/50 shadow-lg shadow-primary/10 ring-1 ring-primary/20 scale-[1.02] md:scale-105"
                    : "border-border hover:shadow-md"
                }`}
              >
                <CardHeader className="pb-4">
                  {tier.badge && (
                    <Badge
                      variant={isGrowth ? "default" : "secondary"}
                      className={`w-fit text-xs mb-2 ${isGrowth ? "" : ""}`}
                    >
                      {tier.badge}
                    </Badge>
                  )}
                  <CardTitle className="text-xl font-[family-name:var(--font-display)]">{tier.name}</CardTitle>
                  <CardDescription>{tier.tagline}</CardDescription>

                  <div className="pt-4">
                    <div className="flex items-baseline gap-1">
                      <span className="text-4xl font-bold text-foreground">${price.display}</span>
                      <span className="text-muted-foreground text-sm">{price.period}</span>
                    </div>
                    {price.billed && (
                      <p className="text-xs text-muted-foreground mt-1">{price.billed}</p>
                    )}
                  </div>
                </CardHeader>

                <CardContent className="space-y-4">
                  {tier.id !== "free" && (
                    <p className="text-xs font-medium text-muted-foreground border-b border-border pb-2">
                      Everything in {tier.id === "growth" ? "Free" : "Growth"}, plus:
                    </p>
                  )}

                  <ul className="space-y-2.5">
                    {features.map((feat: string, i: number) => (
                      <li key={i} className="flex items-start gap-2 text-sm">
                        <Check className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                        <span className="text-foreground">{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <Button
                    onClick={openCalendly}
                    variant={isGrowth ? "default" : "outline"}
                    className={`w-full mt-4 ${isGrowth ? "shadow-md shadow-primary/20" : ""}`}
                    size={isGrowth ? "lg" : "default"}
                  >
                    {tier.cta}
                  </Button>
                  <p className="text-xs text-center text-muted-foreground">No credit card required</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Feature Comparison */}
      <section className="px-4 pb-20">
        <div className="max-w-4xl mx-auto">
          <button
            onClick={() => setCompareOpen(!compareOpen)}
            className="flex items-center gap-2 mx-auto text-sm font-medium text-muted-foreground hover:text-foreground transition-colors mb-6"
          >
            Compare all features
            <ChevronDown className={`w-4 h-4 transition-transform ${compareOpen ? "rotate-180" : ""}`} />
          </button>

          {compareOpen && (
            <div className="overflow-x-auto rounded-lg border border-border">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border bg-muted/50">
                    <th className="text-left p-4 font-medium text-muted-foreground">Feature</th>
                    <th className="text-center p-4 font-medium text-muted-foreground">Free</th>
                    <th className="text-center p-4 font-medium text-foreground bg-primary/5">Growth</th>
                    <th className="text-center p-4 font-medium text-muted-foreground">Business</th>
                  </tr>
                </thead>
                <tbody>
                  {Object.entries(matrix).map(([key, values]: [string, any], i: number) => (
                    <tr key={key} className={`border-b border-border last:border-0 ${i % 2 === 0 ? "" : "bg-muted/30"}`}>
                      <td className="p-4 flex items-center gap-2 font-medium text-foreground">
                        {featureIcons[key]}
                        {featureLabels[key] || key}
                      </td>
                      <td className="p-4 text-center text-muted-foreground">
                        {renderCellValue(values.free)}
                      </td>
                      <td className="p-4 text-center bg-primary/5 font-medium text-foreground">
                        {renderCellValue(values.growth)}
                      </td>
                      <td className="p-4 text-center text-muted-foreground">
                        {renderCellValue(values.business)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>

      {/* FAQ */}
      <section className="px-4 pb-24">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-8 font-[family-name:var(--font-display)] text-foreground">
            Frequently Asked Questions
          </h2>
          <Accordion type="multiple" defaultValue={faq.slice(0, 3).map((_: any, i: number) => `faq-${i}`)}>
            {faq.map((item: any, i: number) => (
              <AccordionItem key={i} value={`faq-${i}`}>
                <AccordionTrigger className="text-left text-foreground">{item.question}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">{item.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <NewFooter onCtaClick={openCalendly} />
    </div>
  );
};

function renderCellValue(value: any) {
  if (value === true) return <Check className="w-4 h-4 text-primary mx-auto" />;
  if (value === false) return <X className="w-4 h-4 text-muted-foreground/40 mx-auto" />;
  return <span>{String(value)}</span>;
}

export default Pricing;
