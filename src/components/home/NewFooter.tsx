import { WordmarkBoxed } from "@/components/logos/WordmarkBoxed";

const columns = [
  {
    title: "Product",
    links: ["Skills Library", "Data Sources", "Documentation", "API Reference"],
  },
  {
    title: "Company",
    links: ["About Us", "Blog", "Contact"],
  },
  {
    title: "Resources",
    links: ["Configuration Guide", "Example Configs", "Changelog"],
  },
  {
    title: "Legal",
    links: ["Privacy Policy", "Terms of Service", "Security"],
  },
];

export const NewFooter = () => {
  return (
    <footer className="bg-foreground text-background">
      <div className="max-w-5xl mx-auto px-6 md:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-12">
          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="font-display font-semibold text-sm uppercase tracking-wider mb-4">{col.title}</h4>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link}>
                    <span className="text-sm text-background/50 hover:text-background/80 transition-colors cursor-pointer leading-relaxed">
                      {link}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-background/10 pt-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="invert">
            <WordmarkBoxed size="md" />
          </div>
          <p className="text-sm text-background/40">
            © 2026 Reasio. Built for technical teams who need answers, not dashboards.
          </p>
        </div>
      </div>
    </footer>
  );
};
