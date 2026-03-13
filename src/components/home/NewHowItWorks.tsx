import { Database, Box, MessageSquare } from "lucide-react";

const steps = [
  {
    icon: Database,
    title: "Configure your data sources",
    desc: 'Configure data sources via JSON: Add API keys (Shopify, Meta Ads, Stripe) or database credentials (PostgreSQL, MongoDB). Supports 100+ tools via MCP protocol.',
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
        <h2 className="font-display text-2xl md:text-3xl font-medium text-foreground mb-14">
          From question to insight in seconds
        </h2>

        <div className="grid md:grid-cols-3 gap-10">
          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <div key={i} className="relative">
                {/* Connecting line on desktop */}
                {i < steps.length - 1 && (
                  <div className="hidden md:block absolute top-5 left-[calc(100%+0.5rem)] w-[calc(100%-1rem)] h-px border-t border-dashed border-border" />
                )}
                <div className="flex items-center gap-3 mb-5">
                  <span className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-semibold font-display">
                    {i + 1}
                  </span>
                  <span className="w-10 h-10 rounded-md bg-muted flex items-center justify-center">
                    <Icon className="w-5 h-5 text-foreground/70" strokeWidth={1.5} />
                  </span>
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
