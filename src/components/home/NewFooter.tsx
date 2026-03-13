import { Link } from "react-router-dom";
import { WordmarkBoxed } from "@/components/logos/WordmarkBoxed";

const columns = [
  {
    title: "Product",
    links: [
      { label: "Skills Library", href: "/#skills" },
      { label: "Data Sources", href: "/#data-sources" },
      { label: "Documentation", href: "/docs" },
      { label: "API Reference", href: "/docs" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
      { label: "Security", href: "/security" },
    ],
  },
];

export const NewFooter = () => {
  const handleAnchorClick = (e: React.MouseEvent, href: string) => {
    if (href.startsWith("/#")) {
      const hash = href.slice(1);
      if (window.location.pathname === "/") {
        e.preventDefault();
        const el = document.querySelector(hash);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <footer className="bg-foreground text-background">
      <div className="max-w-5xl mx-auto px-6 md:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-10 mb-12">
          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="font-display font-semibold text-sm uppercase tracking-wider mb-4">{col.title}</h4>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.href}
                      onClick={(e) => handleAnchorClick(e, link.href)}
                      className="text-sm text-background/50 hover:text-background/80 transition-colors cursor-pointer leading-relaxed"
                    >
                      {link.label}
                    </Link>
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
