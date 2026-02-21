import { SectionHeader } from "./SectionHeader";

export const CustomerLogos = () => {
  return (
    <section className="border-t border-border">
      <div className="max-w-5xl mx-auto px-6 md:px-8 py-20 md:py-28">
        <SectionHeader title="Trusted by operations teams at:" />
        <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="h-12 rounded bg-muted/50 border border-border flex items-center justify-center"
            >
              <span className="text-xs text-muted-foreground/50 font-mono">Logo</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
