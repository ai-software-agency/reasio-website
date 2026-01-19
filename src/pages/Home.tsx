import { WordmarkPrimary } from "@/components/logos/WordmarkPrimary";
import { WordmarkBoxed } from "@/components/logos/WordmarkBoxed";
import { LogoMark } from "@/components/logos/LogoMark";
import { HeroDiagram } from "@/components/HeroDiagram";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const SectionHeader = ({ title, subtitle }: { title: string; subtitle?: string }) => (
  <div className="mb-8">
    <h2 className="text-2xl md:text-3xl font-medium text-foreground mb-2">{title}</h2>
    {subtitle && <p className="text-lg text-muted-foreground">{subtitle}</p>}
  </div>
);

const FeatureBlock = ({ title, description }: { title: string; description: string }) => (
  <div className="border-l-2 border-foreground pl-6 py-2">
    <h3 className="font-semibold text-foreground mb-2 text-base">{title}</h3>
    <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
  </div>
);

const RoleCard = ({ role, description }: { role: string; description: string }) => (
  <div className="flex items-start gap-4">
    <div className="w-2.5 h-2.5 bg-foreground mt-1.5 flex-shrink-0" />
    <div>
      <h3 className="font-semibold text-foreground mb-1">{role}</h3>
      <p className="text-sm text-muted-foreground">{description}</p>
    </div>
  </div>
);

const Home = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Floating Navigation */}
      <div className="fixed top-0 left-0 right-0 z-50 px-4 pt-4">
        <nav className="max-w-5xl mx-auto bg-background/70 backdrop-blur-xl border border-border/50 rounded-2xl shadow-sm">
          <div className="px-6 py-3 flex items-center justify-between">
            <WordmarkBoxed size="md" />
            <div className="flex items-center gap-6">
              <a href="/brand" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Brand
              </a>
              <Button variant="outline" size="sm">
                Talk to us
              </Button>
            </div>
          </div>
        </nav>
      </div>

      {/* Spacer for fixed header */}
      <div className="h-20" />

      {/* Hero */}
      <section className="border-b-2 border-foreground">
        <div className="max-w-5xl mx-auto px-6 md:px-8 py-20 md:py-32">
          <div className="max-w-3xl mb-16">
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-foreground mb-6">
              Operational reasoning, made executable.
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 leading-relaxed">
              Reasio captures expert logic as code and applies it across your systems—so every decision is explainable,
              auditable, and reusable.
            </p>
            <Button size="lg" className="gap-2">
              See how it works
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>

          {/* Hero Diagram - THE system diagram */}
          <HeroDiagram className="mt-16 pt-16 border-t-2 border-foreground" />
        </div>
      </section>

      {/* Section 1 — What Reasio Does */}
      <section className="border-b border-border">
        <div className="max-w-5xl mx-auto px-6 md:px-8 py-16 md:py-24">
          <SectionHeader title="Understand problems. Fix them. Don't start over." />
          <p className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-2xl">
            Reasio helps teams answer complex operational questions, monitor conditions continuously, and safely
            automate routine actions—using the same underlying logic every time.
          </p>
        </div>
      </section>

      {/* Section 2 — Why Reasio Is Different - NO diagrams, just structured blocks */}
      <section className="border-b border-border">
        <div className="max-w-5xl mx-auto px-6 md:px-8 py-20 md:py-28">
          <SectionHeader title="Most AI tools give answers you can't explain." subtitle="Reasio shows its work." />
          <div className="grid md:grid-cols-3 gap-8 md:gap-12">
            <FeatureBlock
              title="Skills, not prompts"
              description="Expert reasoning is stored as skills—real code that can be versioned, tested, and validated."
            />
            <FeatureBlock
              title="Traceable logic"
              description="Every judgment includes a clear reasoning trace, so you can see exactly how a conclusion was reached."
            />
            <FeatureBlock
              title="Confidence bounds"
              description="Outputs include explicit confidence levels and uncertainty, so you know when to trust—and when to verify."
            />
          </div>
        </div>
      </section>

      {/* Section 3 — Skills, Synthesis, Judgments - numbered flow, not boxes */}
      <section className="border-b border-border bg-muted/20">
        <div className="max-w-5xl mx-auto px-6 md:px-8 py-20 md:py-28">
          <SectionHeader title="How Reasio works" />
          <div className="grid md:grid-cols-3 gap-12 md:gap-16">
            <div className="space-y-4">
              <div className="flex items-baseline gap-4">
                <span className="text-4xl font-semibold text-foreground font-display">1</span>
                <h3 className="font-semibold text-foreground text-lg">Skills</h3>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Executable units of expert logic. Each skill encodes a specific piece of domain knowledge as validated,
                versioned code.
              </p>
            </div>
            <div className="space-y-4">
              <div className="flex items-baseline gap-4">
                <span className="text-4xl font-semibold text-foreground font-display">2</span>
                <h3 className="font-semibold text-foreground text-lg">Synthesis</h3>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Composes skills against live data to reach conclusions. The composition is deterministic and fully
                traceable.
              </p>
            </div>
            <div className="space-y-4">
              <div className="flex items-baseline gap-4">
                <span className="text-4xl font-semibold text-foreground font-display">3</span>
                <h3 className="font-semibold text-foreground text-lg">Judgments</h3>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Reusable outputs with full provenance. Every judgment logs what skills were used, what data was
                evaluated, and why.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4 — Execution Roles - icon + label, no diagrams */}
      <section className="border-b border-border">
        <div className="max-w-5xl mx-auto px-6 md:px-8 py-20 md:py-28">
          <SectionHeader title="One system. Different execution roles." />
          <div className="grid md:grid-cols-3 gap-8 md:gap-12 mb-8">
            <RoleCard
              role="Analyst"
              description="Answers questions using skills. Queries data, applies logic, and returns structured conclusions."
            />
            <RoleCard
              role="Monitor"
              description="Watches conditions continuously. Evaluates thresholds and triggers alerts or downstream actions."
            />
            <RoleCard
              role="Operator"
              description="Executes approved actions within strict bounds. Every action is logged and reversible."
            />
          </div>
          <p className="text-sm text-muted-foreground border-t border-border pt-6">
            All roles use the same skills and produce the same explainable judgments.
          </p>
        </div>
      </section>

      {/* Section 5 — Explainability — one log artifact, BIG */}
      <section className="border-b-2 border-foreground bg-muted/20">
        <div className="max-w-5xl mx-auto px-6 md:px-8 py-24 md:py-32">
          <SectionHeader title="Every decision has a trail" />
          <p className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-2xl mb-12">
            Reasio logs every step—from the skills used, to the data evaluated, to the final judgment—so teams can
            audit, trust, and improve the system over time.
          </p>
          
          {/* Hero artifact - the trace log */}
          <div className="border-2 border-foreground bg-background max-w-2xl">
            {/* Artifact header rail */}
            <div className="border-b-2 border-foreground px-6 py-3 bg-foreground text-background flex items-center gap-3">
              <div className="w-2 h-2 bg-background" />
              <span className="text-xs font-semibold uppercase tracking-widest">Trace Log</span>
              <span className="ml-auto font-mono text-xs opacity-70">2024-01-15 14:32:07 UTC</span>
            </div>
            
            {/* Log content - larger, more whitespace */}
            <div className="p-8 font-mono text-base space-y-4">
              <div className="flex justify-between items-baseline py-2 border-b border-border">
                <span className="text-muted-foreground text-sm">judgment</span>
                <span className="text-foreground font-semibold text-lg">quota_exceeded</span>
              </div>
              <div className="flex justify-between items-baseline py-2 border-b border-border">
                <span className="text-muted-foreground text-sm">confidence</span>
                <span className="text-foreground font-semibold">0.94</span>
              </div>
              <div className="flex justify-between items-baseline py-2 border-b border-border">
                <span className="text-muted-foreground text-sm">skills_used</span>
                <span className="text-foreground">[usage_trend, threshold_check]</span>
              </div>
              <div className="flex justify-between items-baseline py-2 border-b border-border">
                <span className="text-muted-foreground text-sm">data_sources</span>
                <span className="text-foreground">[metrics_api, config_store]</span>
              </div>
              <div className="flex justify-between items-baseline py-2">
                <span className="text-muted-foreground text-sm">trace_id</span>
                <span className="text-foreground">8f3a2b1c</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Closing Section */}
      <section className="border-b border-border">
        <div className="max-w-5xl mx-auto px-6 md:px-8 py-20 md:py-28 text-center">
          <h2 className="text-2xl md:text-3xl font-medium text-foreground mb-4">
            Turn expert reasoning into something that runs.
          </h2>
          <p className="text-base md:text-lg text-muted-foreground mb-10 max-w-xl mx-auto">
            Reasio helps teams stop firefighting by making their operational knowledge durable, executable, and
            consistent.
          </p>
          <Button size="lg" className="gap-2">
            Get started
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-logo-primary text-white">
        <div className="max-w-5xl mx-auto px-6 md:px-8 py-12">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <div className="invert">
                <LogoMark size="sm" variant="boxed-dot" />
              </div>
              <span className="font-display text-lg tracking-logo">reasio</span>
            </div>
            <div className="flex gap-8 text-sm text-white/60">
              <a href="/brand" className="hover:text-white transition-colors">
                Brand
              </a>
              <a href="#" className="hover:text-white transition-colors">
                Documentation
              </a>
              <a href="#" className="hover:text-white transition-colors">
                Contact
              </a>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-white/10 text-sm text-white/40">
            © Reasio. Operational reasoning, made executable.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
