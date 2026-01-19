import { WordmarkBoxed } from "@/components/logos/WordmarkBoxed";
import { LogoMark } from "@/components/logos/LogoMark";
import { HeroDiagram } from "@/components/HeroDiagram";
import { HeroTypingAnimation } from "@/components/HeroTypingAnimation";
import { Button } from "@/components/ui/button";
import { ArrowRight, DatabaseZap, GitFork, TextCursorInput, Layers } from "lucide-react";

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

// Artifact card for execution modes — looks like a system output
const ArtifactCard = ({
  name,
  outcome,
  useCase,
  fields,
  meta,
}: {
  name: string;
  outcome: string;
  useCase?: string;
  fields: { key: string; value: string }[];
  meta?: string;
}) => (
  <div className="flex flex-col h-full">
    {/* Name */}
    <h3 className="font-semibold text-foreground text-lg mb-2">{name}</h3>

    {/* One-line outcome */}
    <p className="text-sm text-muted-foreground mb-1">{outcome}</p>
    
    {/* When you'd use this */}
    {useCase && <p className="text-xs text-muted-foreground/70 mb-6">{useCase}</p>}
    {!useCase && <div className="mb-5" />}

    {/* Artifact visual — looks like a judgment/log output */}
    <div className="border border-foreground/60 bg-background font-mono text-xs flex-1 rounded">
      <div className="p-4 space-y-1.5">
        {fields.map((field, i) => (
          <div key={i} className="text-muted-foreground">
            {field.key}: <span className="text-foreground">{field.value}</span>
          </div>
        ))}
        {meta && <div className="text-muted-foreground/50 pt-2 text-[10px]">{meta}</div>}
      </div>
    </div>
  </div>
);

const Home = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Floating Navigation */}
      <div className="fixed top-0 left-0 right-0 z-50 px-4 pt-4">
        <nav className="max-w-5xl mx-auto bg-background/70 backdrop-blur-xl border border-border/50 rounded-lg shadow-sm">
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

      {/* Hero — Diagram + Typing Animation */}
      <section>
        <div className="max-w-5xl mx-auto px-6 md:px-8 py-20 md:py-32">
          <div className="max-w-3xl mb-20">
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-foreground mb-6">
              Operational reasoning, made executable.
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 leading-relaxed">
              Connect your databases and APIs. Ask real operational questions. Turn expert logic into repeatable,
              auditable decisions.
            </p>
            <Button size="lg" className="gap-2">
              See how it works
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>

          {/* Hero Diagram */}
          <HeroDiagram className="mt-16" />

          {/* Typing Animation - below diagram */}
          <div className="mt-20">
            <HeroTypingAnimation />
          </div>
        </div>
      </section>

      {/* Onboarding Flow Section */}
      <section className="border-t border-border">
        <div className="max-w-5xl mx-auto px-6 md:px-8 py-20 md:py-28">
          <SectionHeader
            title="From data to decision in minutes"
            subtitle="Reasio connects to your existing systems, understands their structure, and applies expert reasoning to produce explainable judgments."
          />
          
          {/* Four-step flow */}
          <div className="grid md:grid-cols-4 gap-6 md:gap-4 relative">
            
            {/* Step 1 */}
            <div className="relative">
              <div className="bg-background relative z-10 pr-2">
                {/* Mobile: Icon, number, title on same line */}
                <div className="flex items-center gap-3 md:hidden">
                  <span className="w-8 h-8 rounded bg-muted flex items-center justify-center">
                    <DatabaseZap className="w-[18px] h-[18px] text-muted-foreground" strokeWidth={1.5} />
                  </span>
                  <span className="text-sm font-mono text-foreground">1</span>
                  <h3 className="font-medium text-foreground text-sm">Connect your data.</h3>
                </div>
                {/* Desktop: number on top, icon + title below */}
                <div className="hidden md:block">
                  <span className="text-sm font-mono text-foreground pl-2">1</span>
                  <div className="flex items-center gap-3 mt-2">
                    <span className="w-8 h-8 rounded bg-muted flex items-center justify-center">
                      <DatabaseZap className="w-[18px] h-[18px] text-muted-foreground" strokeWidth={1.5} />
                    </span>
                    <h3 className="font-medium text-foreground text-sm">Connect your data.</h3>
                  </div>
                </div>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed mt-3">
                Bring your data as it is—databases, tools, and services. Reasio works directly with systems like BigQuery, Postgres, or Zendesk without copying or flattening your data.
              </p>
            </div>
            
            {/* Step 2 */}
            <div className="relative">
              <div className="bg-background relative z-10 pr-2">
                {/* Mobile: Icon, number, title on same line */}
                <div className="flex items-center gap-3 md:hidden">
                  <span className="w-8 h-8 rounded bg-muted flex items-center justify-center">
                    <GitFork className="w-[18px] h-[18px] text-muted-foreground" strokeWidth={1.5} />
                  </span>
                  <span className="text-sm font-mono text-foreground">2</span>
                  <h3 className="font-medium text-foreground text-sm">Teach Reasio how things relate.</h3>
                </div>
                {/* Desktop: number on top, icon + title below */}
                <div className="hidden md:block">
                  <span className="text-sm font-mono text-foreground pl-2">2</span>
                  <div className="flex items-center gap-3 mt-2">
                    <span className="w-8 h-8 rounded bg-muted flex items-center justify-center">
                      <GitFork className="w-[18px] h-[18px] text-muted-foreground" strokeWidth={1.5} />
                    </span>
                    <h3 className="font-medium text-foreground text-sm">Teach Reasio how things relate.</h3>
                  </div>
                </div>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed mt-3">
                Show Reasio how pieces of your data connect—like how customers relate to accounts, tickets, or events. You can do this visually or just describe it in plain language. Reasio builds a shared understanding of how your world works.
              </p>
            </div>
            
            {/* Step 3 */}
            <div className="relative">
              <div className="bg-background relative z-10 pr-2">
                {/* Mobile: Icon, number, title on same line */}
                <div className="flex items-center gap-3 md:hidden">
                  <span className="w-8 h-8 rounded bg-muted flex items-center justify-center">
                    <TextCursorInput className="w-[18px] h-[18px] text-muted-foreground" strokeWidth={1.5} />
                  </span>
                  <span className="text-sm font-mono text-foreground">3</span>
                  <h3 className="font-medium text-foreground text-sm">Ask questions and think together.</h3>
                </div>
                {/* Desktop: number on top, icon + title below */}
                <div className="hidden md:block">
                  <span className="text-sm font-mono text-foreground pl-2">3</span>
                  <div className="flex items-center gap-3 mt-2">
                    <span className="w-8 h-8 rounded bg-muted flex items-center justify-center">
                      <TextCursorInput className="w-[18px] h-[18px] text-muted-foreground" strokeWidth={1.5} />
                    </span>
                    <h3 className="font-medium text-foreground text-sm">Ask questions and think together.</h3>
                  </div>
                </div>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed mt-3">
                Ask operational questions in natural language. If something is unclear, Reasio asks follow-up questions—like a colleague would—before reasoning against live data and showing its work.
              </p>
            </div>
            
            {/* Step 4 */}
            <div className="relative">
              <div className="bg-background relative z-10 pr-2">
                {/* Mobile: Icon, number, title on same line */}
                <div className="flex items-center gap-3 md:hidden">
                  <span className="w-8 h-8 rounded bg-muted flex items-center justify-center">
                    <Layers className="w-[18px] h-[18px] text-muted-foreground" strokeWidth={1.5} />
                  </span>
                  <span className="text-sm font-mono text-foreground">4</span>
                  <h3 className="font-medium text-foreground text-sm">Reasio gets better the more you use it.</h3>
                </div>
                {/* Desktop: number on top, icon + title below */}
                <div className="hidden md:block">
                  <span className="text-sm font-mono text-foreground pl-2">4</span>
                  <div className="flex items-center gap-3 mt-2">
                    <span className="w-8 h-8 rounded bg-muted flex items-center justify-center">
                      <Layers className="w-[18px] h-[18px] text-muted-foreground" strokeWidth={1.5} />
                    </span>
                    <h3 className="font-medium text-foreground text-sm">Reasio gets better the more you use it.</h3>
                  </div>
                </div>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed mt-3">
                As you work with Reasio, it learns from your decisions and explanations. Useful reasoning becomes reusable skills—with documentation and version control. So answers improve over time—like working with a teammate who keeps getting smarter.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Data Sources Section */}
      <section className="border-t border-border">
        <div className="max-w-5xl mx-auto px-6 md:px-8 py-20 md:py-28">
          <SectionHeader
            title="Works with your existing data"
            subtitle="Reasio operates directly on live systems—no data duplication, no black-box ingestion."
          />
          
          {/* Data sources grid */}
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8 md:gap-6 mb-8">
            {/* Databases */}
            <div>
              <h3 className="text-sm font-medium text-foreground mb-3">Databases</h3>
              <ul className="space-y-1.5 text-sm text-muted-foreground">
                <li>PostgreSQL</li>
                <li>MySQL</li>
                <li>Supabase</li>
              </ul>
            </div>
            
            {/* Document & search stores */}
            <div>
              <h3 className="text-sm font-medium text-foreground mb-3">Document & search stores</h3>
              <ul className="space-y-1.5 text-sm text-muted-foreground">
                <li>MongoDB</li>
                <li>Elasticsearch</li>
              </ul>
            </div>
            
            {/* APIs */}
            <div>
              <h3 className="text-sm font-medium text-foreground mb-3">APIs</h3>
              <ul className="space-y-1.5 text-sm text-muted-foreground">
                <li>REST APIs</li>
                <li>OpenAPI-based services</li>
              </ul>
            </div>
            
            {/* Platforms */}
            <div>
              <h3 className="text-sm font-medium text-foreground mb-3">Platforms (via MCP)</h3>
              <ul className="space-y-1.5 text-sm text-muted-foreground">
                <li>Stripe</li>
                <li>Shopify</li>
                <li>GitHub</li>
              </ul>
            </div>
          </div>
          
          <p className="text-sm text-muted-foreground/70">
            You can start with a single source and expand over time. Cross-source reasoning is incremental, not required on day one.
          </p>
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
                    Other AI tools
                  </th>
                  <th className="text-left py-3 font-medium text-foreground">
                    <WordmarkBoxed size="sm" />
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border/30">
                  <td className="py-3 pr-8 text-muted-foreground">Prompts & embeddings</td>
                  <td className="py-3 text-foreground font-medium">Versioned skills (code)</td>
                </tr>
                <tr className="border-b border-border/30">
                  <td className="py-3 pr-8 text-muted-foreground">Opaque generation</td>
                  <td className="py-3 text-foreground font-medium">Bounded synthesis</td>
                </tr>
                <tr className="border-b border-border/30">
                  <td className="py-3 pr-8 text-muted-foreground">Answers</td>
                  <td className="py-3 text-foreground font-medium">Judgments</td>
                </tr>
                <tr className="border-b border-border/30">
                  <td className="py-3 pr-8 text-muted-foreground">None or post-hoc</td>
                  <td className="py-3 text-foreground font-medium">Full reasoning trace</td>
                </tr>
                <tr>
                  <td className="py-3 pr-8 text-muted-foreground">Guess → verify</td>
                  <td className="py-3 text-foreground font-medium">Confidence bounds</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-muted-foreground mt-8 max-w-2xl">
            Reasio does this by storing expert logic as skills, composing them deterministically against live data, and
            producing reusable judgments.
          </p>
        </div>
      </section>

      {/* Section 4 — Three Execution Modes — product pillars with artifact cards */}
      <section className="border-t border-border">
        <div className="max-w-5xl mx-auto px-6 md:px-8 py-20 md:py-28">
          <SectionHeader title="Three execution modes, one system." />
          <div className="grid md:grid-cols-3 gap-8 md:gap-12 mb-10">
            <ArtifactCard
              name="Analyst"
              outcome="You get answers."
              useCase="Ad hoc questions and investigations"
              fields={[
                { key: "judgment", value: "quota_exceeded" },
                { key: "confidence", value: "0.94" },
                { key: "trace_id", value: "8f3a2b1c" },
              ]}
            />
            <ArtifactCard
              name="Monitor"
              outcome="You get continuous watch."
              useCase="Continuous checks and alerts (planned)"
              fields={[
                { key: "judgment", value: "threshold_crossed" },
                { key: "confidence", value: "0.91" },
                { key: "trace_id", value: "2d4e6f8a" },
              ]}
              meta="runs every 5m"
            />
            <ArtifactCard
              name="Operator"
              outcome="You get action."
              useCase="Automated actions (future)"
              fields={[
                { key: "judgment", value: "session_stale" },
                { key: "action", value: "reset_session" },
                { key: "status", value: "executed" },
              ]}
              meta="logged · reversible"
            />
          </div>
          <p className="text-sm text-muted-foreground">
            All three use the same skills and produce the same explainable judgments.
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
          <div className="border border-foreground/60 bg-background max-w-xl font-mono text-sm rounded">
            <div className="p-6 space-y-2 text-muted-foreground">
              <div>
                judgment: <span className="text-foreground">quota_exceeded</span>
              </div>
              <div>
                confidence: <span className="text-foreground">0.94</span>
              </div>
              <div>
                skills: <span className="text-foreground">[usage_trend, threshold_check]</span>
              </div>
              <div>
                sources: <span className="text-foreground">[metrics_api, config_store]</span>
              </div>
              <div>
                trace_id: <span className="text-foreground">8f3a2b1c</span>
              </div>
              <div className="text-muted-foreground/60 pt-2">2024-01-15 14:32:07 UTC</div>
            </div>
          </div>
        </div>
      </section>

      {/* Closing Section */}
      <section className="border-t border-border">
        <div className="max-w-5xl mx-auto px-6 md:px-8 py-20 md:py-28 text-center">
          <h2 className="text-2xl md:text-3xl font-medium text-foreground mb-4">
            Ready to try this with your data?
          </h2>
          <p className="text-base md:text-lg text-muted-foreground mb-10 max-w-xl mx-auto">
            We're working closely with early teams connecting real systems and shaping the product.
          </p>
          <Button size="lg" className="gap-2">
            Talk to us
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
