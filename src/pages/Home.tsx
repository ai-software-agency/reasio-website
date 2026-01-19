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

// Feature blocks - no borders, just spacing and typography
const FeatureBlock = ({ title, description }: { title: string; description: string }) => (
  <div className="py-2">
    <h3 className="font-semibold text-foreground mb-2 text-base">{title}</h3>
    <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
  </div>
);

const RoleCard = ({ role, description }: { role: string; description: string }) => (
  <div className="flex items-start gap-4">
    <div className="w-1.5 h-1.5 bg-foreground mt-2 flex-shrink-0" />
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

      {/* Hero — no heavy border, let it breathe */}
      <section>
        <div className="max-w-5xl mx-auto px-6 md:px-8 py-20 md:py-32">
          <div className="max-w-3xl mb-20">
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

          {/* Hero Diagram - THE system diagram, calm and structural */}
          <HeroDiagram className="mt-16" />
        </div>
      </section>

      {/* Section 1 — What Reasio Does — increased vertical breathing room */}
      <section className="border-t border-border">
        <div className="max-w-5xl mx-auto px-6 md:px-8 py-20 md:py-28">
          <SectionHeader title="Understand problems. Fix them. Don't start over." />
          <p className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-2xl">
            Reasio helps teams answer complex operational questions, monitor conditions continuously, and safely
            automate routine actions—using the same underlying logic every time.
          </p>
        </div>
      </section>

      {/* Section 2 — Systems Comparison Table */}
      <section className="border-t border-border">
        <div className="max-w-5xl mx-auto px-6 md:px-8 py-20 md:py-28">
          <SectionHeader title="Most AI tools give answers you can't explain." subtitle="Reasio shows its work." />
          
          {/* Comparison table — no outer border, no vertical lines, minimal */}
          <div className="max-w-2xl">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border/50">
                  <th className="text-left py-3 pr-8 font-normal text-muted-foreground/70 uppercase tracking-wider text-xs">
                    <span className="inline-flex items-center gap-2">
                      <span className="w-3 h-3 border border-muted-foreground/40" />
                      Other AI tools
                    </span>
                  </th>
                  <th className="text-left py-3 font-normal text-muted-foreground uppercase tracking-wider text-xs">
                    <span className="inline-flex items-center gap-2">
                      <span className="w-3 h-3 bg-foreground" />
                      Reasio
                    </span>
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border/30">
                  <td className="py-4 pr-8 text-muted-foreground">Prompts & embeddings</td>
                  <td className="py-4 text-foreground">Versioned skills (code)</td>
                </tr>
                <tr className="border-b border-border/30">
                  <td className="py-4 pr-8 text-muted-foreground">Opaque generation</td>
                  <td className="py-4 text-foreground">Bounded synthesis</td>
                </tr>
                <tr className="border-b border-border/30">
                  <td className="py-4 pr-8 text-muted-foreground">Answers</td>
                  <td className="py-4 text-foreground">Judgments</td>
                </tr>
                <tr className="border-b border-border/30">
                  <td className="py-4 pr-8 text-muted-foreground">None or post-hoc</td>
                  <td className="py-4 text-foreground">Full reasoning trace</td>
                </tr>
                <tr>
                  <td className="py-4 pr-8 text-muted-foreground">Guess → verify</td>
                  <td className="py-4 text-foreground">Confidence bounds</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Section 2 Alt — Paired Columns (editorial, no table) */}
      <section className="border-t border-border">
        <div className="max-w-5xl mx-auto px-6 md:px-8 py-20 md:py-28">
          <SectionHeader title="Most AI tools give answers you can't explain." subtitle="Reasio shows its work." />
          
          <div className="grid md:grid-cols-2 gap-16 md:gap-24 max-w-3xl">
            {/* Left column: Other AI tools */}
            <div>
              <div className="inline-flex items-center gap-2 mb-8">
                <span className="w-3 h-3 border border-muted-foreground/40" />
                <span className="text-xs uppercase tracking-wider text-muted-foreground/70">Other AI tools</span>
              </div>
              <div className="space-y-6 text-muted-foreground">
                <p>Prompts & embeddings</p>
                <p>Opaque generation</p>
                <p>Post-hoc explanation</p>
              </div>
            </div>
            
            {/* Right column: Reasio */}
            <div>
              <div className="inline-flex items-center gap-2 mb-8">
                <span className="w-3 h-3 bg-foreground" />
                <span className="text-xs uppercase tracking-wider text-muted-foreground">Reasio</span>
              </div>
              <div className="space-y-6 text-foreground">
                <p>Versioned skills (code)</p>
                <p>Bounded synthesis</p>
                <p>Judgments with full trace</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3 — How Reasio works — simplified, one sentence per step */}
      <section className="border-t border-border bg-muted/10">
        <div className="max-w-5xl mx-auto px-6 md:px-8 py-20 md:py-28">
          <SectionHeader title="How Reasio works" />
          <div className="grid md:grid-cols-3 gap-12 md:gap-16">
            <div>
              <span className="text-sm font-medium text-muted-foreground uppercase tracking-wide">1. Skills</span>
              <p className="text-sm text-muted-foreground leading-relaxed mt-2">
                Expert logic encoded as versioned, validated code.
              </p>
            </div>
            <div>
              <span className="text-sm font-medium text-muted-foreground uppercase tracking-wide">2. Synthesis</span>
              <p className="text-sm text-muted-foreground leading-relaxed mt-2">
                Skills composed against live data, deterministically.
              </p>
            </div>
            <div>
              <span className="text-sm font-medium text-muted-foreground uppercase tracking-wide">3. Judgments</span>
              <p className="text-sm text-muted-foreground leading-relaxed mt-2">
                Reusable outputs with full provenance and audit trails.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4 — Execution Roles — text-first, minimal */}
      <section className="border-t border-border">
        <div className="max-w-5xl mx-auto px-6 md:px-8 py-20 md:py-28">
          <SectionHeader title="One system. Different execution roles." />
          <div className="grid md:grid-cols-3 gap-8 md:gap-12 mb-8">
            <RoleCard
              role="Analyst"
              description="Answers questions using skills. Queries data, applies logic, returns structured conclusions."
            />
            <RoleCard
              role="Monitor"
              description="Watches conditions continuously. Evaluates thresholds, triggers alerts or downstream actions."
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

      {/* Section 5 — Trace Log — simple monospace block, no decoration */}
      <section className="border-t border-border bg-muted/10">
        <div className="max-w-5xl mx-auto px-6 md:px-8 py-24 md:py-32">
          <SectionHeader title="Every decision has a trail" />
          <p className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-2xl mb-12">
            Reasio logs every step—from the skills used, to the data evaluated, to the final judgment—so teams can
            audit, trust, and improve the system over time.
          </p>
          
          {/* Trace log — simple, trustworthy, like a raw log */}
          <div className="border border-border bg-background max-w-xl font-mono text-sm">
            <div className="p-6 space-y-2 text-muted-foreground">
              <div>judgment: <span className="text-foreground">quota_exceeded</span></div>
              <div>confidence: <span className="text-foreground">0.94</span></div>
              <div>skills: <span className="text-foreground">[usage_trend, threshold_check]</span></div>
              <div>sources: <span className="text-foreground">[metrics_api, config_store]</span></div>
              <div>trace_id: <span className="text-foreground">8f3a2b1c</span></div>
              <div className="text-muted-foreground/60 pt-2">2024-01-15 14:32:07 UTC</div>
            </div>
          </div>
        </div>
      </section>

      {/* Closing Section */}
      <section className="border-t border-border">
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
