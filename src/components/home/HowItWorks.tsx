import { DatabaseZap, TextCursorInput, LayoutDashboard } from "lucide-react";
import { SectionHeader } from "./SectionHeader";

const steps = [
  {
    icon: DatabaseZap,
    title: "Connect your data",
    description:
      "MQTT broker, Kafka cluster, Shopify store—whatever you've got. Paste one connection string. We handle the rest.",
  },
  {
    icon: TextCursorInput,
    title: "Ask your question",
    description:
      "In English. Like you'd ask a coworker.\n\n'Show me temps from Floor 3. Alert when any exceed 75°C.'\n\nThat's it. No SQL. No PromQL. No queries.",
  },
  {
    icon: LayoutDashboard,
    title: "Get your answer",
    description:
      "Dashboard deployed. Alerts running. Data flowing.\n\nOps team unblocked. Engineering team unbothered.",
  },
];

export const HowItWorks = () => {
  return (
    <section className="border-t border-border">
      <div className="max-w-5xl mx-auto px-6 md:px-8 py-20 md:py-28">
        <SectionHeader title="Three steps. That's it." />

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, i) => (
            <div key={i}>
              <span className="w-10 h-10 rounded bg-muted flex items-center justify-center mb-4">
                <step.icon className="w-5 h-5 text-foreground/70" strokeWidth={1.5} />
              </span>
              <h3 className="font-medium text-foreground text-sm mb-3">{step.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed whitespace-pre-line">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
