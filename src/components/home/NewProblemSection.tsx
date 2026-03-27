export const NewProblemSection = () => {
  return (
    <section className="border-b border-border bg-muted/30">
      <div className="max-w-5xl mx-auto px-6 md:px-8 py-20 md:py-28">
        <h2 className="font-display text-2xl md:text-3xl font-medium text-foreground mb-6 text-center">
          Every company rebuilds the same analytical expertise from scratch.
        </h2>

        <div className="max-w-2xl mx-auto space-y-4 text-lg text-muted-foreground leading-relaxed">
          <p>
            A Shopify analyst at your company is building the exact same attribution model
            that someone at another company built last month. And the month before that.
          </p>

          <p>
            That knowledge never gets packaged. It never gets reused.
          </p>

          <p className="text-foreground font-medium">
            Reasio fixes this. We've encoded the expertise as skills — so you connect your
            data, ask a question, and get the answer that took someone else two days to build.
          </p>
        </div>
      </div>
    </section>
  );
};
