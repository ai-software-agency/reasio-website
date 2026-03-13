import { NewNavbar } from "@/components/home/NewNavbar";
import { NewFooter } from "@/components/home/NewFooter";

declare global {
  interface Window {
    Calendly?: {
      initPopupWidget: (options: { url: string }) => void;
    };
  }
}

const openCalendly = () => {
  if (window.Calendly) {
    window.Calendly.initPopupWidget({ url: 'https://calendly.com/bdeol2/quick-chat' });
  }
};

const Privacy = () => {
  return (
    <div className="min-h-screen bg-background">
      <NewNavbar onCtaClick={openCalendly} />
      <div className="h-20" />
      <section className="border-b border-border">
        <div className="max-w-5xl mx-auto px-6 md:px-8 py-20 md:py-28">
          <h1 className="font-display text-3xl md:text-4xl font-semibold text-foreground mb-4">Privacy Policy</h1>
          <p className="text-lg text-muted-foreground">Coming soon.</p>
        </div>
      </section>
      <NewFooter />
    </div>
  );
};

export default Privacy;
