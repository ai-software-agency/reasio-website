import { useState } from "react";
import { Link } from "react-router-dom";
import { WordmarkBoxed } from "@/components/logos/WordmarkBoxed";
import { Button } from "@/components/ui/button";
import { Calendar, ChevronDown, ShoppingCart, Package } from "lucide-react";

interface NavbarProps {
  onCtaClick?: () => void;
}

const useCases = [
  { label: "Streaming Data", href: "https://justinx.ai", icon: Package, external: true },
  { label: "EV Charging", href: "https://edrv.io", icon: Package, external: true },
  { label: "E-commerce", href: "/ecommerce", icon: ShoppingCart, external: false },
];

export const Navbar = ({ onCtaClick }: NavbarProps) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed top-0 left-0 right-0 z-50 px-4 pt-4">
      <nav className="max-w-5xl mx-auto bg-background/70 backdrop-blur-xl border border-border/50 rounded-lg shadow-sm">
        <div className="px-6 py-3 flex items-center justify-between">
          <Link to="/">
            <WordmarkBoxed size="md" />
          </Link>
          <div className="flex items-center gap-6">
            {/* Use Cases Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setIsOpen(true)}
              onMouseLeave={() => setIsOpen(false)}
            >
              <button 
                className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors py-2"
              >
                Use Cases
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
              </button>
              
              {/* Dropdown Menu with hover bridge */}
              {isOpen && (
                <div className="absolute top-full left-0 pt-2 w-56">
                  {/* Invisible bridge to maintain hover */}
                  <div className="absolute -top-2 left-0 right-0 h-4" />
                  
                  <div className="bg-background border border-border/80 rounded-lg shadow-lg shadow-foreground/5">
                    <ul className="py-2 px-1">
                      {useCases.map((item) => {
                        const Icon = item.icon;
                        return (
                          <li key={item.label}>
                            {item.external ? (
                              <a
                                href={item.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-3 px-4 py-2.5 text-sm text-muted-foreground hover:text-foreground hover:bg-muted/50 rounded-md transition-colors"
                              >
                                <Icon className="w-4 h-4 stroke-[1.5]" />
                                {item.label}
                              </a>
                            ) : (
                              <Link
                                to={item.href}
                                className="flex items-center gap-3 px-4 py-2.5 text-sm text-muted-foreground hover:text-foreground hover:bg-muted/50 rounded-md transition-colors"
                              >
                                <Icon className="w-4 h-4 stroke-[1.5]" />
                                {item.label}
                              </Link>
                            )}
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </div>
              )}
            </div>

            <Button size="sm" onClick={onCtaClick} className="gap-2">
              <Calendar className="w-4 h-4" />
              Let's Talk
            </Button>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
