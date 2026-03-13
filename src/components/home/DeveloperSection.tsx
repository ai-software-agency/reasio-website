import { FileCode, Puzzle, Server, Wifi } from "lucide-react";

const features = [
  {
    icon: FileCode,
    title: "Configuration as Code",
    subtitle: "datasources.json + mcp.json",
    desc: "Version control your entire analytics setup.",
  },
  {
    icon: Puzzle,
    title: "Extensible Skills",
    subtitle: "TypeScript scripts + schema references",
    desc: "Build custom skills for your domain.",
  },
  {
    icon: Server,
    title: "Multi-Tenant Architecture",
    subtitle: "Isolated Docker containers per tenant",
    desc: "Deploy once, serve multiple teams securely.",
  },
  {
    icon: Wifi,
    title: "API-First Design",
    subtitle: "POST /api/chat with SSE streaming",
    desc: "Programmatic access for automation.",
  },
];

export const DeveloperSection = () => {
  return (
    <section className="border-b border-border">
      <div className="max-w-5xl mx-auto px-6 md:px-8 py-20 md:py-28">
        <h2 className="font-display text-2xl md:text-3xl font-medium text-foreground mb-12">
          Built for developers who hate traditional BI
        </h2>

        <div className="grid sm:grid-cols-2 gap-6">
          {features.map((f) => {
            const Icon = f.icon;
            return (
              <div key={f.title} className="border border-border rounded-lg bg-card p-6 transition-all hover:shadow-md hover:shadow-foreground/5 hover:border-muted-foreground/20">
                <div className="flex items-start gap-4">
                  <span className="w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Icon className="w-5 h-5 text-primary" strokeWidth={1.5} />
                  </span>
                  <div>
                    <h3 className="font-display font-semibold text-foreground mb-0.5">{f.title}</h3>
                    <p className="text-xs font-mono text-primary/70 mb-2">{f.subtitle}</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
