import { Link } from "react-router-dom";
import { WordmarkBoxed } from "@/components/logos/WordmarkBoxed";

export const Footer = () => {
  return (
    <footer className="bg-logo-primary text-white">
      <div className="max-w-5xl mx-auto px-6 md:px-8 py-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <Link to="/" className="block invert">
            <WordmarkBoxed size="md" />
          </Link>
          <div className="text-sm text-white/40">
            © 2026 Reasio. Operational reasoning, made executable.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
