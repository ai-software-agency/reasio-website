import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { WordmarkBoxed } from "@/components/logos/WordmarkBoxed";
import { Button } from "@/components/ui/button";
import { ArrowRight, Menu, X } from "lucide-react";

interface NewNavbarProps {
  onCtaClick?: () => void;
}

const navLinks = [
  { label: "Skills", href: "/skills" },
  { label: "Pricing", href: "#pricing" },
  { label: "Book a Call", href: "calendly", special: true },
];

export const NewNavbar = ({ onCtaClick }: NewNavbarProps) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    if (href === "calendly") {
      if (window.Calendly) {
        window.Calendly.initPopupWidget({ url: 'https://calendly.com/bdeol2/quick-chat' });
      }
    } else if (href.startsWith("#")) {
      if (location.pathname === "/") {
        const el = document.querySelector(href);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      } else {
        navigate("/" + href);
      }
    } else {
      navigate(href);
    }
  };

  return (
    <div className="fixed top-0 left-0 right-0 z-50 px-4 pt-4">
      <nav className={`max-w-5xl mx-auto bg-background/70 backdrop-blur-xl border border-border/50 rounded-lg transition-all ${scrolled ? "shadow-lg shadow-foreground/5" : "shadow-sm"}`}>
        <div className="px-6 py-3 flex items-center justify-between">
          <button onClick={() => { setMobileOpen(false); if (location.pathname === "/") { window.scrollTo({ top: 0, behavior: "smooth" }); } else { navigate("/"); } }} className="cursor-pointer">
            <WordmarkBoxed size="md" />
          </button>

          {/* Desktop */}
          <div className="hidden md:flex items-center gap-7">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => handleNavClick(link.href)}
                className="text-[0.9rem] tracking-wide text-muted-foreground hover:text-foreground transition-colors"
              >
                {link.label}
              </button>
            ))}
            <Button size="default" asChild className="gap-2 shadow-md shadow-primary/20">
              <a href="https://app.reasio.ai/sign-up" target="_blank" rel="noopener noreferrer">
                Start Free
                <ArrowRight className="w-4 h-4" />
              </a>
            </Button>
          </div>

          {/* Mobile toggle */}
          <button className="md:hidden text-foreground" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="md:hidden px-6 pb-4 space-y-3 border-t border-border/30 pt-3">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => handleNavClick(link.href)}
                className="block text-[0.9rem] tracking-wide text-muted-foreground hover:text-foreground transition-colors w-full text-left"
              >
                {link.label}
              </button>
            ))}
            <Button size="default" asChild className="gap-2 w-full shadow-md shadow-primary/20">
              <a href="https://app.reasio.ai/sign-up" target="_blank" rel="noopener noreferrer">
                Start Free
                <ArrowRight className="w-4 h-4" />
              </a>
            </Button>
          </div>
        )}
      </nav>
    </div>
  );
};
