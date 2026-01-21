import { Link } from "react-router-dom";
import reasioLogo from "@/assets/reasio-logo-white.png";

export const Footer = () => {
  return (
    <footer className="bg-logo-primary text-white">
      <div className="max-w-5xl mx-auto px-6 md:px-8 py-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <Link to="/" className="flex items-center">
            <img 
              src={reasioLogo} 
              alt="Reasio" 
              className="h-6 w-auto"
            />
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
