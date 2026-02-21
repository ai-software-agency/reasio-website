import { ArrowRight } from "lucide-react";
import { SectionHeader } from "./SectionHeader";

export const SolutionSection = () => {
  return (
    <section className="border-t border-border">
      <div className="max-w-5xl mx-auto px-6 md:px-8 py-20 md:py-28">
        <SectionHeader title="Ask in English. Get answers now." />

        <div className="max-w-2xl mb-12">
          <p className="text-base text-muted-foreground leading-relaxed mb-4">
            Reasio connects to your data—MQTT streams, Kafka topics, Shopify stores, APIs, databases—and lets your ops team ask questions in plain English.
          </p>
          <p className="text-base text-muted-foreground leading-relaxed mb-4">
            No dashboards to configure. No infrastructure to manage. No engineering tickets.
          </p>
          <p className="text-base text-foreground leading-relaxed">
            Just type: "Show me all chargers over 45°C in the last hour" → working dashboard, 60 seconds later.
          </p>
        </div>

        {/* Minimal input → output flow */}
        <div className="border border-border rounded bg-muted/10 p-8 max-w-xl">
          <div className="flex items-center gap-4 font-mono text-sm text-muted-foreground">
            <span className="text-foreground">question</span>
            <ArrowRight className="w-4 h-4 text-foreground/40 shrink-0" strokeWidth={1.5} />
            <span>reasoning</span>
            <ArrowRight className="w-4 h-4 text-foreground/40 shrink-0" strokeWidth={1.5} />
            <span className="text-foreground">dashboard</span>
          </div>
        </div>
      </div>
    </section>
  );
};
