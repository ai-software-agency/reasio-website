import { useState } from "react";
import { Link } from "react-router-dom";
import { WordmarkBoxed } from "@/components/logos/WordmarkBoxed";
import { Button } from "@/components/ui/button";
import { ArrowRight, ChevronDown } from "lucide-react";

interface NavbarProps {
  onCtaClick?: () => void;
}

const useCases = [
  { label: "E-commerce", href: "/ecommerce" },
  { label: "Fulfilled by Amazon", href: "/fba" },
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
                <ChevronDown className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
              </button>
              
              {/* Dropdown Menu */}
              {isOpen && (
                <div className="absolute top-full left-0 mt-1 w-48 bg-background border border-border rounded-lg shadow-lg z-50">
                  <ul className="py-2">
                    {useCases.map((item) => (
                      <li key={item.label}>
                        <Link
                          to={item.href}
                          className="block px-4 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors"
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <Button size="sm" onClick={onCtaClick} className="gap-2">
              Talk to us
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
