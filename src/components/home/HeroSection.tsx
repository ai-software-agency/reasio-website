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
            Reasio turns operational questions into instant answers. Ask in English, get dashboards, alerts, and reports—whether you're monitoring sensor streams, managing EV chargers, or tracking real profit.
          </p>
          <p className="text-base text-muted-foreground/70 mb-10 leading-relaxed">
            No SQL. No engineering tickets. No waiting weeks for a simple dashboard. Just connect your data and start asking questions.
          </p>

          <div className="flex flex-col sm:flex-row gap-3">
            <Button asChild variant="outline" className="gap-2">
              <a href="https://justinx.ai" target="_blank" rel="noopener noreferrer">
                Streaming Data
                <ArrowRight className="w-4 h-4" />
              </a>
            </Button>
            <Button asChild variant="outline" className="gap-2">
              <Link to="/ev-charging">
                EV Charging
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" className="gap-2">
              <Link to="/ecommerce">
                E-commerce
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>
        </div>

        {/* Three product interface placeholders */}
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { label: "Streaming Data", img: streamingDataImg },
            { label: "EV Charging", img: evChargingImg },
            { label: "E-commerce", img: ecommerceImg },
          ].map(({ label, img }) => (
            <div
              key={label}
              className="border border-border rounded bg-muted/30 aspect-[4/3] flex items-center justify-center overflow-hidden"
            >
              <img src={img} alt={label} className="w-full h-full object-cover" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
