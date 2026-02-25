import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import streamingDataImg from "@/assets/streaming-data.png";
import evChargingImg from "@/assets/ev-charging.png";
import ecommerceImg from "@/assets/ecommerce.png";

export const HeroSection = () => {
  return (
    <section>
      <div className="max-w-5xl mx-auto px-6 md:px-8 py-20 md:py-32">
        <div className="max-w-3xl mb-16">
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-foreground mb-6">
            Your operations move fast. Your answers should too.
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-4 leading-relaxed">
            Ask operational questions in English. Get dashboards, alerts, and reports in seconds—from sensor streams to
            EV chargers to profit tracking.
          </p>
          <p className="text-base text-muted-foreground/70 mb-10 leading-relaxed">
            No SQL. No engineering tickets. No waiting weeks for a simple dashboard. Just connect your data and start
            asking questions.
          </p>
        </div>

        {/* Three product cards with button + image */}
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { label: "Streaming Data", img: streamingDataImg, href: "https://justinx.ai", external: true },
            { label: "EV Charging", img: evChargingImg, href: "https://edrv.io", external: true },
            { label: "E-commerce", img: ecommerceImg, href: "/ecommerce", external: false },
          ].map(({ label, img, href, external }) => (
            <div key={label} className="flex flex-col items-start gap-2">
              {external ? (
                <a href={href} target="_blank" rel="noopener noreferrer" className="font-bold text-foreground hover:text-primary transition-colors inline-flex items-center gap-1.5">
                  {label}
                  <ArrowRight className="w-4 h-4" />
                </a>
              ) : (
                <Link to={href} className="font-bold text-foreground hover:text-primary transition-colors inline-flex items-center gap-1.5">
                  {label}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              )}
              {external ? (
                <a href={href} target="_blank" rel="noopener noreferrer" className="border border-border rounded bg-muted/30 flex items-center justify-center overflow-hidden w-full">
                  <img src={img} alt={label} className="w-full h-auto object-contain" />
                </a>
              ) : (
                <Link to={href} className="border border-border rounded bg-muted/30 flex items-center justify-center overflow-hidden w-full">
                  <img src={img} alt={label} className="w-full h-auto object-contain" />
                </Link>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
