import { Link } from "react-router-dom";
import { WordmarkBoxed } from "@/components/logos/WordmarkBoxed";

const linkGroups = [
  {
    title: "Products",
    links: [
      { label: "JustinX", href: "/justinx" },
      { label: "Energy", href: "/ev-charging" },
      { label: "Commerce", href: "/ecommerce" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "#" },
      { label: "Blog", href: "#" },
      { label: "Contact", href: "#" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Docs", href: "#" },
      { label: "Newsletter", href: "#" },
      { label: "GitHub", href: "#" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy", href: "#" },
      { label: "Terms", href: "#" },
    ],
  },
];

export const HomeFooter = () => {
  return (
    <footer className="bg-logo-primary text-white">
      <div className="max-w-5xl mx-auto px-6 md:px-8 py-12">
        <div className="grid sm:grid-cols-2 md:grid-cols-5 gap-8 mb-10">
          {/* Logo column */}
          <div className="md:col-span-1">
            <Link to="/" className="block invert mb-4">
              <WordmarkBoxed size="md" />
            </Link>
          </div>

          {/* Link columns */}
          {linkGroups.map((group) => (
            <div key={group.title}>
              <h4 className="text-sm font-medium text-white/70 mb-3">{group.title}</h4>
              <ul className="space-y-2">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.href}
                      className="text-sm text-white/40 hover:text-white/80 transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white/10 pt-6">
          <p className="text-sm text-white/40">© 2026 Reasio. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
