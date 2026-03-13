import { Database, Box, MessageSquare } from "lucide-react";

const steps = [
  {
    icon: Database,
    title: "Configure your data sources",
    desc: 'Add API keys for Shopify, Meta Ads, Stripe, or database credentials via JSON config. Supports PostgreSQL, MongoDB, Elasticsearch, and 100+ tools via MCP protocol.',
  },
  {
    icon: Box,
    title: "Deploy your agent with skills",
    desc: "Choose which skills to enable for your team. Deploy as an isolated container with your config.",
  },
  {
    icon: MessageSquare,
    title: "Query in natural language",
    desc: "Ask questions in plain English: 'What's my MRR growth?' 'Who are my best customers?' Get answers with charts and tables in seconds.",
  },
];

export const NewHowItWorks = () => {
  return (
    <section id="how-it-works" className="border-b border-border">
      <div className="max-w-5xl mx-auto px-6 md:px-8 py-20 md:py-28">
        <h2 className="font-display text-2xl md:text-3xl font-medium text-foreground mb-12">
          From question to insight in seconds
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <div key={i}>
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-10 h-10 rounded bg-muted flex items-center justify-center">
                    <Icon className="w-5 h-5 text-foreground/70" strokeWidth={1.5} />
                  </span>
                  <span className="text-sm font-mono text-muted-foreground/60">Step {i + 1}</span>
                </div>
                <h3 className="font-display font-semibold text-foreground mb-2">{step.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{step.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
