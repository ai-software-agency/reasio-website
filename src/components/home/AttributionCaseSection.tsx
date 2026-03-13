export const AttributionCaseSection = () => {
  return (
    <section className="border-b border-border bg-muted/10">
      <div className="max-w-5xl mx-auto px-6 md:px-8 py-20 md:py-28">
        <h2 className="font-display text-2xl md:text-3xl font-medium text-foreground mb-12">
          Use case: Why Meta says you're profitable, but you're not
        </h2>

        <div className="grid md:grid-cols-2 gap-10">
          {/* Problem */}
          <div>
            <h3 className="font-display font-semibold text-foreground mb-3">The Problem</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Meta Ads Manager says: ROAS is 3.5x. Your bank account says: You're break-even. The disconnect? Last-click attribution lies.
            </p>
          </div>

          {/* Solution */}
          <div>
            <h3 className="font-display font-semibold text-foreground mb-3">Reasio connects Shopify + Meta Ads</h3>
            <div className="border border-border rounded-lg bg-card font-mono text-sm p-5 space-y-3">
              <div className="text-muted-foreground">
                <span className="text-primary">→</span> "What's my true ROAS from Meta last month?"
              </div>
              <div className="border-t border-border pt-3 space-y-1.5">
                <div className="text-muted-foreground">
                  Meta Reports: <span className="text-foreground">$12,450 → $43,200 = 3.47x ROAS</span>
                </div>
                <div className="text-muted-foreground">
                  Actual (Shopify): <span className="text-foreground">$12,450 → $28,900 = 2.32x ROAS</span>
                </div>
                <div className="text-destructive font-semibold">
                  Gap: -$14,300 over-attribution
                </div>
              </div>
              <div className="border-t border-border pt-3 space-y-1">
                <div className="text-muted-foreground text-xs">
                  Best day: <span className="text-foreground">Thursday (6.97x ROAS)</span>
                </div>
                <div className="text-muted-foreground text-xs">
                  Action: <span className="text-foreground">Shift budget to midweek campaigns</span>
                </div>
                <div className="text-primary text-xs font-semibold mt-1">
                  Result: 40% improvement in true ROAS within 2 weeks
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
