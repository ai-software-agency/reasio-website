import { useState, useEffect, KeyboardEvent } from 'react';
import { Link } from 'react-router-dom';
import { WordmarkBoxed } from "@/components/logos/WordmarkBoxed";
import { LogoMark } from "@/components/logos/LogoMark";
import { Button } from "@/components/ui/button";
import { ArrowRight, Calendar } from "lucide-react";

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

const SectionHeader = ({ title, subtitle }: { title: string; subtitle?: string }) => (
  <div className="mb-8">
    <h2 className="text-2xl md:text-3xl font-medium text-foreground mb-2">{title}</h2>
    {subtitle && <p className="text-lg text-muted-foreground">{subtitle}</p>}
  </div>
);

// Hero Diagram for e-commerce: FB Ads + Shopify Returns -> True Margin -> Judgment
const EcommerceHeroDiagram = () => {
  const FlowArrow = () => (
    <div className="hidden lg:flex items-center justify-center px-6">
      <svg width="48" height="16" viewBox="0 0 48 16" fill="none" className="text-foreground/40">
        <line x1="0" y1="8" x2="40" y2="8" stroke="currentColor" strokeWidth="1" />
        <path d="M40 8L34 4M40 8L34 12" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
      </svg>
    </div>
  );

  const MobileFlowArrow = () => (
    <div className="flex lg:hidden w-full justify-center py-4">
      <svg width="16" height="32" viewBox="0 0 16 32" fill="none" className="text-foreground/40">
        <line x1="8" y1="0" x2="8" y2="24" stroke="currentColor" strokeWidth="1" />
        <path d="M8 24L4 18M8 24L12 18" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
      </svg>
    </div>
  );

  return (
    <div className="w-full">
      <div className="flex flex-col lg:flex-row items-center lg:items-start justify-center gap-0">
        {/* Stage 1: Data Sources */}
        <div className="flex-1 max-w-xs">
          <div className="text-xs font-medium text-muted-foreground uppercase tracking-widest mb-4">
            Data Sources
          </div>
          <div className="space-y-2">
            <div className="border border-foreground/60 bg-background px-4 py-2.5 rounded">
              <span className="text-foreground font-mono text-sm">FB Ads Data</span>
            </div>
            <div className="border border-foreground/60 bg-background px-4 py-2.5 rounded">
              <span className="text-foreground font-mono text-sm">Shopify Returns</span>
            </div>
          </div>
        </div>

        <FlowArrow />
        <MobileFlowArrow />

        {/* Stage 2: Synthesis */}
        <div className="flex-1 max-w-xs">
          <div className="text-xs font-medium text-muted-foreground uppercase tracking-widest mb-4">
            Synthesis
          </div>
          <div className="border border-foreground/60 bg-muted/10 p-6 rounded">
            <div className="flex flex-col items-center gap-2 text-sm font-mono text-muted-foreground">
              <div className="flex items-center gap-2">
                <span>revenue</span>
                <span className="text-foreground/40">−</span>
                <span>returns</span>
                <span className="text-foreground/40">−</span>
                <span>shipping</span>
              </div>
              <ArrowRight className="w-3 h-3 text-foreground/40" strokeWidth={1.5} />
              <span className="text-foreground">True Margin</span>
            </div>
          </div>
        </div>

        <FlowArrow />
        <MobileFlowArrow />

        {/* Stage 3: Judgment */}
        <div className="flex-1 max-w-xs lg:min-w-[280px]">
          <div className="text-xs font-medium text-muted-foreground uppercase tracking-widest mb-4">
            Judgment
          </div>
          <div className="border border-foreground/60 bg-background p-6 rounded">
            <div className="font-mono text-sm space-y-3">
              <div className="flex justify-between gap-6">
                <span className="text-muted-foreground">result</span>
                <span className="text-foreground">DO_NOT_SCALE</span>
              </div>
              <div className="flex justify-between gap-6">
                <span className="text-muted-foreground">true_roas</span>
                <span className="text-foreground">1.9x</span>
              </div>
              <div className="flex justify-between gap-6">
                <span className="text-muted-foreground">confidence</span>
                <span className="text-foreground">0.94</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Interactive Ask Input
const AskInput = () => {
  const [inputValue, setInputValue] = useState('');

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && inputValue.trim()) {
      openCalendly();
    }
  };

  return (
    <div className="mt-12">
      <span className="text-muted-foreground font-mono text-sm">Ask:</span>
      <div className="relative mt-2">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="What's my true ROAS after returns and shipping?"
          className="w-full bg-transparent border-b border-foreground/30 font-mono text-lg md:text-xl text-foreground py-2 focus:outline-none focus:border-foreground/60 placeholder:text-muted-foreground/50"
        />
        <span className="absolute right-0 top-1/2 -translate-y-1/2 w-0.5 h-6 bg-foreground animate-pulse" />
      </div>
      <p className="text-xs text-muted-foreground/60 mt-2">Press Enter to get started</p>
    </div>
  );
};

// Result indicators (checkmarks)
const ResultIndicators = () => (
  <div className="mt-10 font-mono text-sm space-y-1.5">
    <div className="text-foreground">✓ Judgment produced</div>
    <div className="text-foreground">✓ Reasoning trace attached</div>
    <div className="text-foreground">✓ Confidence bounds applied</div>
  </div>
);

// Timeline Stepper
const TimelineStepper = () => {
  const steps = [
    { time: "0:00", title: "Connect Facebook & Shopify", description: "OAuth into both platforms. No CSV uploads." },
    { time: "3:00", title: "Ask your first question", description: '"What\'s my net revenue after returns for FB customers last month?"' },
    { time: "5:00", title: "See the Judgment", description: "Judgment produced with 0.94 confidence score." },
    { time: "8:00", title: "Train a skill", description: '"Weekly true ROAS by campaign" — reusable forever.' },
  ];

  return (
    <div className="space-y-0">
      {steps.map((step, index) => (
        <div key={index} className="flex gap-6 relative">
          {/* Timeline line */}
          {index < steps.length - 1 && (
            <div className="absolute left-[2.75rem] top-10 w-px h-full bg-foreground/20" />
          )}
          
          {/* Time badge */}
          <div className="flex-shrink-0 w-14 pt-1">
            <span className="font-mono text-sm text-muted-foreground">{step.time}</span>
          </div>
          
          {/* Content */}
          <div className="pb-10">
            <h3 className="font-medium text-foreground mb-1">{step.title}</h3>
            <p className="text-sm text-muted-foreground">{step.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

const Ecommerce = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Floating Navigation */}
      <div className="fixed top-0 left-0 right-0 z-50 px-4 pt-4">
        <nav className="max-w-5xl mx-auto bg-background/70 backdrop-blur-xl border border-border/50 rounded-lg shadow-sm">
          <div className="px-6 py-3 flex items-center justify-between">
            <Link to="/">
              <WordmarkBoxed size="md" />
            </Link>
            <div className="flex items-center gap-6">
              <Button size="sm" onClick={openCalendly} className="gap-2">
                Talk to us
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </nav>
      </div>

      {/* Spacer for fixed header */}
      <div className="h-20" />

      {/* Hero Section */}
      <section>
        <div className="max-w-5xl mx-auto px-6 md:px-8 py-20 md:py-32">
          <div className="max-w-3xl mb-16">
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-foreground mb-6">
              Stop Scaling Losing Ads.<br />Get True ROAS in 10 Minutes.
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 leading-relaxed">
              Connect Facebook Ads and Shopify. Reasio reasons across both to find your actual profit after returns and shipping—not just the inflated numbers in Ads Manager.
            </p>
            <Button size="lg" className="gap-2" onClick={openCalendly}>
              Get Started
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>

          {/* Hero Diagram */}
          <EcommerceHeroDiagram />

          {/* Ask Input */}
          <AskInput />

          {/* Result Indicators */}
          <ResultIndicators />
        </div>
      </section>

      {/* The Problem Section */}
      <section className="border-t border-border">
        <div className="max-w-5xl mx-auto px-6 md:px-8 py-20 md:py-28">
          <SectionHeader title="The Gap: Why your dashboard is lying." />
          
          <div className="max-w-2xl">
            {/* Comparison callout */}
            <div className="border border-foreground/60 bg-background rounded p-6 mb-8">
              <div className="font-mono text-sm space-y-4">
                <div className="flex justify-between items-center gap-8">
                  <span className="text-muted-foreground">Facebook says ROAS is</span>
                  <span className="text-foreground text-lg">2.8x</span>
                </div>
                <div className="border-t border-foreground/20" />
                <div className="flex justify-between items-center gap-8">
                  <span className="text-muted-foreground">After returns and shipping, Reasio shows</span>
                  <span className="text-foreground text-lg">1.9x</span>
                </div>
              </div>
            </div>

            {/* Callout */}
            <div className="bg-muted/20 border border-foreground/30 rounded px-6 py-4">
              <p className="font-mono text-sm text-foreground">
                ⚠ You've been scaling a losing campaign.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 10-Minute Aha Section */}
      <section className="border-t border-border">
        <div className="max-w-5xl mx-auto px-6 md:px-8 py-20 md:py-28">
          <SectionHeader 
            title="The 10-Minute Aha" 
            subtitle="From connect to insight, faster than you'd expect."
          />
          
          <TimelineStepper />
        </div>
      </section>

      {/* Performance Comparison Table */}
      <section className="border-t border-border">
        <div className="max-w-5xl mx-auto px-6 md:px-8 py-20 md:py-28">
          <SectionHeader 
            title="What you see vs. what's real." 
            subtitle="While competitors show static charts, Reasio provides a Reasoning Trace for every answer."
          />

          <div className="max-w-4xl overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border/50">
                  <th className="text-left py-3 pr-4 font-normal text-muted-foreground/70 uppercase tracking-wider text-xs">
                    Feature
                  </th>
                  <th className="text-left py-3 px-4 font-normal text-muted-foreground/70 uppercase tracking-wider text-xs">
                    Triple Whale / Northbeam
                  </th>
                  <th className="text-left py-3 pl-4 font-medium text-foreground">
                    <WordmarkBoxed size="sm" />
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border/30">
                  <td className="py-4 pr-4 text-foreground font-medium align-top">Data Logic</td>
                  <td className="py-4 px-4 text-muted-foreground align-top">
                    <div className="font-medium text-foreground/80">Black Box</div>
                    <div>You see the chart, but not the math.</div>
                  </td>
                  <td className="py-4 pl-4 text-foreground align-top">
                    <div className="font-medium">Glass Box</div>
                    <div>Full reasoning trace shows exactly how the answer was reached.</div>
                  </td>
                </tr>
                <tr className="border-b border-border/30">
                  <td className="py-4 pr-4 text-foreground font-medium align-top">Logic Storage</td>
                  <td className="py-4 px-4 text-muted-foreground align-top">
                    <div className="font-medium text-foreground/80">Ephemeral</div>
                    <div>Knowledge is trapped in their UI.</div>
                  </td>
                  <td className="py-4 pl-4 text-foreground align-top">
                    <div className="font-medium">Durable Skills</div>
                    <div>Logic is captured as versioned, reusable units of expert knowledge.</div>
                  </td>
                </tr>
                <tr className="border-b border-border/30">
                  <td className="py-4 pr-4 text-foreground font-medium align-top">Adoption</td>
                  <td className="py-4 px-4 text-muted-foreground align-top">
                    <div className="font-medium text-foreground/80">Rigid</div>
                    <div>You use their pre-built dashboards.</div>
                  </td>
                  <td className="py-4 pl-4 text-foreground align-top">
                    <div className="font-medium">Collaborative</div>
                    <div>Use the Skill Editor to teach the AI your specific business logic.</div>
                  </td>
                </tr>
                <tr>
                  <td className="py-4 pr-4 text-foreground font-medium align-top">Attribution</td>
                  <td className="py-4 px-4 text-muted-foreground align-top">
                    <div className="font-medium text-foreground/80">Probabilistic</div>
                    <div>Guessing based on pixels.</div>
                  </td>
                  <td className="py-4 pl-4 text-foreground align-top">
                    <div className="font-medium">Deterministic</div>
                    <div>Synthesized code queries your live databases and APIs directly.</div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="border-t border-border">
        <div className="max-w-5xl mx-auto px-6 md:px-8 py-20 md:py-28 text-center">
          <h2 className="text-2xl md:text-3xl font-medium text-foreground mb-4">
            Ready to see your true margins?
          </h2>
          <p className="text-base md:text-lg text-muted-foreground mb-10 max-w-xl mx-auto">
            Join our early access for bootstrapped merchants.
          </p>
          <Button size="lg" className="gap-2" onClick={openCalendly}>
            Get Started
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-logo-primary text-white">
        <div className="max-w-5xl mx-auto px-6 md:px-8 py-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="invert">
                <LogoMark size="sm" variant="boxed-dot" />
              </div>
              <span className="font-display text-lg tracking-logo">reasio</span>
            </div>
            <div className="text-sm text-white/40">
              © 2026 Reasio. Operational reasoning, made executable.
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Calendly Widget Button */}
      <button
        onClick={openCalendly}
        className="fixed bottom-4 right-6 z-50 flex items-center gap-2 bg-primary text-primary-foreground px-4 py-3 rounded-lg shadow-lg hover:bg-primary/90 transition-colors"
      >
        <Calendar className="w-5 h-5" />
        <span className="text-sm font-medium">Book a tour</span>
      </button>
    </div>
  );
};

export default Ecommerce;
