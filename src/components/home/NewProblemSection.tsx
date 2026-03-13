import { X } from "lucide-react";

export const NewProblemSection = () => {
  const problems = [
    { q: '"What\'s our MRR growth?"', a: "Another Stripe dashboard" },
    { q: '"Who are our best customers?"', a: "Another Shopify dashboard" },
    { q: '"What\'s our true ROAS?"', a: "Another attribution model" },
  ];

  return (
    <section className="border-b border-border bg-muted/30">
      <div className="max-w-5xl mx-auto px-6 md:px-8 py-20 md:py-28">
        <h2 className="font-display text-2xl md:text-3xl font-medium text-foreground mb-4 text-center">
          The same questions. The same dashboards. Every single time.
        </h2>
        <p className="text-lg text-muted-foreground mb-8 text-center">Every data analyst builds the same things:</p>

        <div className="space-y-4 mb-10 max-w-2xl mx-auto">
          {problems.map((p, i) => (
            <div key={i} className="flex items-start gap-3 text-base">
              <X className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" strokeWidth={2.5} />
              <span>
                <span className="text-foreground font-medium">{p.q}</span>
                <span className="text-muted-foreground"> → {p.a}</span>
              </span>
            </div>
          ))}
        </div>

        <p className="text-lg font-medium text-foreground text-center">
          Stop rebuilding. Start with expertise built in.
        </p>
      </div>
    </section>
  );
};
