import { FileCode, Puzzle, Server, Wifi } from "lucide-react";

const features = [
  {
    icon: FileCode,
    title: "Configuration as Code",
    desc: "datasources.json + mcp.json. Version control your analytics setup.",
  },
  {
    icon: Puzzle,
    title: "Extensible Skills",
    desc: "TypeScript scripts + schema references. Build custom skills for your domain.",
  },
  {
    icon: Server,
    title: "Multi-Tenant Architecture",
    desc: "Isolated containers per customer. Deploy once, serve many teams.",
  },
  {
    icon: Wifi,
    title: "API-First",
    desc: "POST /api/chat for programmatic access. SSE streaming for real-time results.",
  },
];

export const DeveloperSection = () => {
  return (
    <section className="border-b border-border">
      <div className="max-w-5xl mx-auto px-6 md:px-8 py-20 md:py-28">
        <h2 className="font-display text-2xl md:text-3xl font-medium text-foreground mb-12">
          Built for developers who hate traditional BI
        </h2>

        <div className="grid sm:grid-cols-2 gap-8">
          {features.map((f) => {
            const Icon = f.icon;
            return (
              <div key={f.title} className="flex gap-4">
                <span className="w-10 h-10 rounded bg-muted flex items-center justify-center flex-shrink-0">
                  <Icon className="w-5 h-5 text-foreground/70" strokeWidth={1.5} />
                </span>
                <div>
                  <h3 className="font-display font-semibold text-foreground mb-1">{f.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
