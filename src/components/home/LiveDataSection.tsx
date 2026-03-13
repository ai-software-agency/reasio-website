import { Check } from "lucide-react";

const features = [
  "Query databases in real-time",
  "Stream API data on demand",
  "No data copying or warehouses",
  "Fully secure — data stays in your systems",
];

export const LiveDataSection = () => {
  return (
    <section className="border-b border-border">
      <div className="max-w-5xl mx-auto px-6 md:px-8 py-20 md:py-28">
        <h2 className="font-display text-2xl md:text-3xl font-medium text-foreground mb-4">
          Real-time queries. No ETL. No delays.
        </h2>
        <p className="text-base md:text-lg text-muted-foreground mb-8 max-w-2xl leading-relaxed">
          Powered by live data streaming infrastructure, Reasio queries your data sources directly. No data warehouses, no pipeline delays, no stale dashboards.
        </p>
        <ul className="space-y-2.5">
          {features.map((f) => (
            <li key={f} className="flex items-center gap-2.5 text-sm text-foreground">
              <Check className="w-4 h-4 text-primary flex-shrink-0" />
              {f}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
