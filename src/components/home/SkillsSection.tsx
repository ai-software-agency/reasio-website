import { Button } from "@/components/ui/button";
import { Calendar } from "lucide-react";

interface SkillsSectionProps {
  onCtaClick: () => void;
}

const skills = [
  {
    title: "SaaS Analytics",
    emoji: "💼",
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
    emoji: "🛍️",
    label: "12 pre-built skills including:",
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
    emoji: "📊",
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
  return (
    <section id="skills" className="border-b border-border bg-muted/10">
      <div className="max-w-5xl mx-auto px-6 md:px-8 py-20 md:py-28">
        <h2 className="font-display text-2xl md:text-3xl font-medium text-foreground mb-3">
          Pre-built skills that know your industry
        </h2>
        <p className="text-base md:text-lg text-muted-foreground mb-12 max-w-2xl leading-relaxed">
          Reasio comes with analytical expertise encoded as executable "skills" — not blank dashboards. Each skill knows: Your domain, Common questions teams ask, How to calculate the answers, Best practices for analysis.
        </p>

        <div className="grid md:grid-cols-3 gap-6 mb-10">
          {skills.map((skill) => (
            <div key={skill.title} className="border border-border rounded-lg bg-card p-6">
              <h3 className="font-display font-semibold text-foreground text-lg mb-1">
                {skill.emoji} {skill.title}
              </h3>
              {skill.label && (
                <p className="text-xs text-muted-foreground mb-3">{skill.label}</p>
              )}
              <ul className="space-y-1.5 mt-3">
                {skill.items.map((item, i) => (
                  <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                    <span className="text-primary mt-0.5">•</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <Button size="lg" onClick={onCtaClick} className="gap-2">
          <Calendar className="w-4 h-4" />
          Request Concierge Setup
        </Button>
      </div>
    </section>
  );
};
