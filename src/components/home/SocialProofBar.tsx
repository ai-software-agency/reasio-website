export const SocialProofBar = () => {
  return (
    <section className="border-b border-border bg-muted/20">
      <div className="max-w-5xl mx-auto px-6 md:px-8 py-4">
        <div className="flex flex-wrap items-center justify-center gap-2 text-sm text-muted-foreground">
          <span className="flex items-center gap-2">
            <span className="font-medium text-foreground">In production at Hitachi Zero Carbon</span>
          </span>
          <span className="hidden sm:inline text-border">·</span>
          <span>20+ pre-built skills</span>
          <span className="hidden sm:inline text-border">·</span>
          <span>50+ data teams in early access</span>
        </div>
      </div>
    </section>
  );
};
