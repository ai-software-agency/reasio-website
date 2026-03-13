import { WordmarkBoxed } from "@/components/logos/WordmarkBoxed";

const rows = [
  { feature: "Getting started", traditional: "Build from scratch", reasio: "Pre-built skills" },
  { feature: "Time to insight", traditional: "Days / weeks", reasio: "Seconds" },
  { feature: "Interface", traditional: "SQL + drag & drop", reasio: "Natural language" },
  { feature: "Domain knowledge", traditional: "You build it", reasio: "Built in" },
  { feature: "Data sources", traditional: "Warehouse only", reasio: "Direct + APIs + MCP" },
  { feature: "Target user", traditional: "Non-technical stakeholders", reasio: "Technical data analysts" },
];

export const ComparisonSection = () => {
  return (
    <section className="border-b border-border bg-muted/10">
      <div className="max-w-5xl mx-auto px-6 md:px-8 py-20 md:py-28">
        <h2 className="font-display text-2xl md:text-3xl font-medium text-foreground mb-12">
          Reasio vs Traditional BI Tools
        </h2>

        <div className="max-w-2xl">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border/50">
                <th className="text-left py-3 pr-8 font-normal text-muted-foreground/70 uppercase tracking-wider text-xs">
                  Feature
                </th>
                <th className="text-left py-3 pr-8 font-normal text-muted-foreground/70 uppercase tracking-wider text-xs">
                  Metabase / Looker
                </th>
                <th className="text-left py-3 font-medium text-foreground">
                  <WordmarkBoxed size="sm" />
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, i) => (
                <tr key={i} className={i < rows.length - 1 ? "border-b border-border/30" : ""}>
                  <td className="py-3 pr-8 text-foreground">{row.feature}</td>
                  <td className="py-3 pr-8 text-muted-foreground">{row.traditional}</td>
                  <td className="py-3 text-foreground font-medium">{row.reasio}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="text-sm text-muted-foreground mt-8 leading-relaxed">
            Reasio is purpose-built for fast answers to common analytical questions. Use it alongside traditional BI tools for the best of both worlds: Reasio for speed, BI tools for custom exploration.
          </p>
        </div>
      </div>
    </section>
  );
};
