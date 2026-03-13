import { Check, Database, ArrowRight, LineChart } from "lucide-react";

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
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="font-display text-2xl md:text-3xl font-medium text-foreground mb-4">
              Real-time queries. No ETL. No delays.
            </h2>
            <p className="text-base md:text-lg text-muted-foreground mb-8 leading-relaxed">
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

          {/* Simple diagram */}
          <div className="flex flex-col items-center gap-4">
            <div className="flex items-center gap-4 w-full max-w-xs">
              <div className="flex-1 border border-border rounded-lg bg-card p-4 text-center">
                <Database className="w-6 h-6 text-muted-foreground mx-auto mb-1.5" strokeWidth={1.5} />
                <span className="text-xs text-muted-foreground font-mono">Database</span>
              </div>
              <ArrowRight className="w-5 h-5 text-primary flex-shrink-0" />
              <div className="flex-1 border-2 border-primary/40 rounded-lg bg-primary/5 p-4 text-center">
                <span className="text-xs font-display font-semibold text-foreground">Reasio</span>
              </div>
              <ArrowRight className="w-5 h-5 text-primary flex-shrink-0" />
              <div className="flex-1 border border-border rounded-lg bg-card p-4 text-center">
                <LineChart className="w-6 h-6 text-muted-foreground mx-auto mb-1.5" strokeWidth={1.5} />
                <span className="text-xs text-muted-foreground font-mono">Results</span>
              </div>
            </div>
            <p className="text-xs text-muted-foreground font-mono">No ETL · No warehouse · Real-time</p>
          </div>
        </div>
      </div>
    </section>
  );
};
