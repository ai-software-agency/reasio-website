import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Calendar, Briefcase, ShoppingBag, BarChart3 } from "lucide-react";

interface SkillsSectionProps {
  onCtaClick: () => void;
}

const skills = [
  {
    title: "SaaS Analytics",
    icon: Briefcase,
    learnMoreHref: "#skills",
    learnMoreType: "anchor" as const,
    items: [
      "Revenue metrics (MRR, ARR, growth rate)",
      "Churn analysis by cohort",
      "Customer lifetime value",
      "Retention curves",
      "Subscription analytics",
    ],
  },
  {
    title: "Ecommerce Analytics",
    icon: ShoppingBag,
    label: "12 Pre-Built Skills",
    learnMoreHref: "/use-cases/ecommerce-attribution",
    learnMoreType: "link" as const,
    items: [
      "Order analysis & trends",
      "Customer segmentation",
      "Product performance",
      "Cart abandonment",
      "Marketing attribution (Meta → Shopify)",
      "Campaign ROAS optimization",
      "Fraud detection",
      "Geographic analysis",
    ],
  },
  {
    title: "Marketing Analytics",
    icon: BarChart3,
    learnMoreHref: "#skills",
    learnMoreType: "anchor" as const,
    items: [
      "Cross-platform attribution",
      "True ROAS calculation",
      "Campaign performance",
      "Ad spend optimization",
      "Traffic source analysis",
    ],
  },
];

export const SkillsSection = ({ onCtaClick }: SkillsSectionProps) => {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="skills" className="border-b border-border bg-muted/10">
      <div className="max-w-5xl mx-auto px-6 md:px-8 py-20 md:py-28">
        <h2 className="font-display text-2xl md:text-3xl font-medium text-foreground mb-3">
          Pre-built skills that know your industry
        </h2>
        <div className="text-base md:text-lg text-muted-foreground mb-12 max-w-2xl leading-[1.7]">
          <p className="mb-4">Reasio comes with analytical expertise encoded as executable "skills" — not blank dashboards.</p>
          <p className="mb-3">Each skill knows:</p>
          <ul className="space-y-1.5 mb-4">
            <li className="flex items-start gap-2"><span className="text-primary mt-0.5">•</span> Your domain (SaaS, ecommerce, marketing)</li>
            <li className="flex items-start gap-2"><span className="text-primary mt-0.5">•</span> Common questions teams ask</li>
            <li className="flex items-start gap-2"><span className="text-primary mt-0.5">•</span> How to calculate the answers</li>
            <li className="flex items-start gap-2"><span className="text-primary mt-0.5">•</span> Best practices for analysis</li>
          </ul>
          <p>Just connect your data and ask questions. The skills handle the rest.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {skills.map((skill) => {
            const Icon = skill.icon;
            return (
              <div
                key={skill.title}
                className="border border-border rounded-lg bg-card p-7 flex flex-col transition-all hover:shadow-md hover:shadow-foreground/5 hover:border-muted-foreground/20"
              >
                <div className="flex items-center gap-3 mb-1">
                  <span className="w-9 h-9 rounded-md bg-primary/10 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-primary" strokeWidth={1.5} />
                  </span>
                  <h3 className="font-display font-semibold text-foreground text-lg">{skill.title}</h3>
                </div>
                {skill.label && (
                  <span className="inline-block text-xs font-medium text-primary bg-primary/10 rounded-full px-2.5 py-0.5 mt-2 mb-1 w-fit">
                    {skill.label}
                  </span>
                )}
                <ul className="space-y-2 mt-4 flex-1">
                  {skill.items.map((item, i) => (
                    <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                      <span className="text-primary mt-0.5">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="mt-5 pt-4 border-t border-border">
                  {skill.learnMoreType === "anchor" ? (
                    <button
                      onClick={() => scrollTo(skill.learnMoreHref)}
                      className="text-sm text-primary hover:text-primary/80 font-medium transition-colors"
                    >
                      Learn more →
                    </button>
                  ) : (
                    <Link
                      to={skill.learnMoreHref}
                      className="text-sm text-primary hover:text-primary/80 font-medium transition-colors"
                    >
                      Learn more →
                    </Link>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-center">
          <Button size="lg" onClick={onCtaClick} className="gap-2 shadow-md shadow-primary/20">
            <Calendar className="w-4 h-4" />
            Request Concierge Setup
          </Button>
        </div>
      </div>
    </section>
  );
};
