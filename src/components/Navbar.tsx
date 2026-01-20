import { Link } from "react-router-dom";
import { WordmarkBoxed } from "@/components/logos/WordmarkBoxed";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

interface NavbarProps {
  onCtaClick?: () => void;
}

export const Navbar = ({ onCtaClick }: NavbarProps) => {
  return (
    <div className="fixed top-0 left-0 right-0 z-50 px-4 pt-4">
      <nav className="max-w-5xl mx-auto bg-background/70 backdrop-blur-xl border border-border/50 rounded-lg shadow-sm">
        <div className="px-6 py-3 flex items-center justify-between">
          <Link to="/">
            <WordmarkBoxed size="md" />
          </Link>
          <div className="flex items-center gap-6">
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
