import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export const FinalCTA = () => {
  return (
    <section className="border-t border-border">
      <div className="max-w-5xl mx-auto px-6 md:px-8 py-20 md:py-28 text-center">
        <h2 className="text-2xl md:text-3xl font-medium text-foreground mb-4">
          Stop waiting. Start asking.
        </h2>
        <p className="text-base md:text-lg text-muted-foreground mb-10">
          Choose your starting point.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <div className="flex flex-col items-center gap-1">
            <Button asChild size="lg" className="gap-2">
              <Link to="/justinx">
                Try JustinX Free
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
            <span className="text-xs text-muted-foreground">For streaming data & IoT</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <Button asChild size="lg" variant="outline" className="gap-2">
              <Link to="/ev-charging">
                Demo EV Charging
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
            <span className="text-xs text-muted-foreground">For charging networks</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <Button asChild size="lg" variant="outline" className="gap-2">
              <Link to="/ecommerce">
                Demo Commerce
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
            <span className="text-xs text-muted-foreground">For e-commerce profit tracking</span>
          </div>
        </div>
      </div>
    </section>
  );
};
