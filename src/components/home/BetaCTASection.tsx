import { Button } from "@/components/ui/button";
import { Calendar, Check } from "lucide-react";

interface BetaCTASectionProps {
  onCtaClick: () => void;
}

export const BetaCTASection = ({ onCtaClick }: BetaCTASectionProps) => {
  return (
    <section className="border-b border-border bg-primary/5">
      <div className="max-w-5xl mx-auto px-6 md:px-8 py-20 md:py-28">
        <h2 className="font-display text-2xl md:text-3xl font-medium text-foreground mb-4">
          Join 50+ data teams testing Reasio
        </h2>
        <p className="text-base text-muted-foreground mb-8 max-w-2xl">We're looking for technical teams willing to:</p>

        <div className="grid sm:grid-cols-2 gap-8 max-w-2xl mb-10">
          <div>
            <ul className="space-y-2.5">
              {[
                "Connect their real data sources",
                "Try the skills in production scenarios",
                "Give honest feedback on UX and features",
              ].map((item) => (
                <li key={item} className="flex items-center gap-2.5 text-sm text-foreground">
                  <Check className="w-4 h-4 text-primary flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-sm text-muted-foreground mb-2.5 font-medium">In return, you get:</p>
            <ul className="space-y-2.5">
              {[
                "Concierge onboarding — we'll configure everything with you",
                "Free access during beta + 50% lifetime discount after",
                "Direct line to the founders (Slack/email)",
                "Influence on roadmap — request custom skills",
              ].map((item) => (
                <li key={item} className="flex items-center gap-2.5 text-sm text-foreground">
                  <Check className="w-4 h-4 text-primary flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-start gap-4">
          <Button size="lg" onClick={onCtaClick} className="gap-2 shadow-md shadow-primary/20">
            <Calendar className="w-4 h-4" />
            Request Concierge Setup
          </Button>
          <a
            href="mailto:hello@reasio.com"
            className="text-sm text-muted-foreground hover:text-foreground underline-offset-4 hover:underline transition-colors py-3"
          >
            Or email us: hello@reasio.com
          </a>
        </div>
      </div>
    </section>
  );
};
