import { Check, Lock } from "lucide-react";

const directIntegrations = [
  "Shopify Admin API",
  "Meta Marketing API",
  "PostgreSQL / MySQL / MongoDB",
  "Elasticsearch",
];

const mcpIntegrations = [
  "Stripe (payments, subscriptions)",
  "Attio (CRM data)",
  "100+ MCP servers",
  "GitHub, Slack, custom tools",
];

const codeSnippet = `{
  "id": "shopify",
  "description": "Production Shopify store",
  "shop": "your-store.myshopify.com",
  "accessToken": "shpat_..."
}`;

export const DataSourcesSection = () => {
  return (
    <section id="data-sources" className="border-b border-border bg-muted/10">
      <div className="max-w-5xl mx-auto px-6 md:px-8 py-20 md:py-28">
        <h2 className="font-display text-2xl md:text-3xl font-medium text-foreground mb-4">
          Bring your own data
        </h2>
        <p className="text-base text-muted-foreground mb-12 max-w-2xl leading-relaxed">
          Configure data sources with JSON. You control the credentials — API keys, database passwords, or MCP server endpoints.
        </p>

        <div className="grid md:grid-cols-2 gap-10 mb-10">
          <div>
            <h3 className="font-display font-semibold text-foreground mb-4">Direct Integrations</h3>
            <ul className="space-y-2.5">
              {directIntegrations.map((item) => (
                <li key={item} className="flex items-center gap-2.5 text-sm text-muted-foreground">
                  <Check className="w-4 h-4 text-primary flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-display font-semibold text-foreground mb-4">Via MCP Protocol</h3>
            <ul className="space-y-2.5">
              {mcpIntegrations.map((item) => (
                <li key={item} className="flex items-center gap-2.5 text-sm text-muted-foreground">
                  <Check className="w-4 h-4 text-primary flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Code snippet with dark theme */}
        <div className="border border-border rounded-lg overflow-hidden max-w-lg mb-8 shadow-sm">
          <div className="border-b border-foreground/10 bg-foreground px-4 py-2 text-xs text-background/60 font-mono">
            datasources.json
          </div>
          <pre className="p-4 text-sm font-mono bg-foreground text-background/90 overflow-x-auto leading-relaxed">
            <code>{codeSnippet}</code>
          </pre>
        </div>

        <div className="flex items-center gap-3 text-sm text-foreground bg-primary/5 border border-primary/20 rounded-lg px-4 py-3 max-w-lg">
          <Lock className="w-5 h-5 text-primary flex-shrink-0" />
          <span>
            <span className="font-medium">Secure:</span> Credentials are never sent to the AI model. Only used at query execution time.
          </span>
        </div>
      </div>
    </section>
  );
};
