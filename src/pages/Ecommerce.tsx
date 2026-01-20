import { useState, useEffect, KeyboardEvent } from 'react';
import { Link } from 'react-router-dom';
import { WordmarkBoxed } from "@/components/logos/WordmarkBoxed";
import { LogoMark } from "@/components/logos/LogoMark";
import { Button } from "@/components/ui/button";
import { ArrowRight, Calendar, Play } from "lucide-react";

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

// Animated Terminal Window - Claude Code style
const ExecutionTerminal = () => {
  const [displayedLines, setDisplayedLines] = useState<string[]>([]);
  const [currentLineIndex, setCurrentLineIndex] = useState(0);
  const [currentCharIndex, setCurrentCharIndex] = useState(0);
  const [isTyping, setIsTyping] = useState(true);

  const terminalLines = [
    { prefix: "[PLANNING]", text: " Scanning Shopify Orders for last 24 hours...", delay: 40 },
    { prefix: "[MAPPING]", text: " Deterministically joining 1,240 returns to Meta Ad IDs via UTMs...", delay: 35 },
    { prefix: "[SYNTHESIS]", text: " Reconciling Net Revenue (Shopify) vs. Ad Spend (Meta)...", delay: 35 },
    { prefix: "[RESULT]", text: ' FINDING: "Winter Fleece" Campaign | FB ROAS: 3.2x | True ROAS: 1.4x', delay: 30 },
    { prefix: "[JUDGMENT]", text: " High return rate (22%) detected. Suggest: PAUSE CAMPAIGN.", delay: 30 },
  ];

  useEffect(() => {
    if (currentLineIndex >= terminalLines.length) {
      setIsTyping(false);
      // Reset after pause
      const resetTimer = setTimeout(() => {
        setDisplayedLines([]);
        setCurrentLineIndex(0);
        setCurrentCharIndex(0);
        setIsTyping(true);
      }, 4000);
      return () => clearTimeout(resetTimer);
    }

    const currentLine = terminalLines[currentLineIndex];
    const fullLine = currentLine.prefix + currentLine.text;

    if (currentCharIndex < fullLine.length) {
      const timer = setTimeout(() => {
        setDisplayedLines(prev => {
          const newLines = [...prev];
          newLines[currentLineIndex] = fullLine.substring(0, currentCharIndex + 1);
          return newLines;
        });
        setCurrentCharIndex(prev => prev + 1);
      }, currentLine.delay);
      return () => clearTimeout(timer);
    } else {
      // Move to next line after a pause
      const timer = setTimeout(() => {
        setCurrentLineIndex(prev => prev + 1);
        setCurrentCharIndex(0);
      }, 600);
      return () => clearTimeout(timer);
    }
  }, [currentLineIndex, currentCharIndex, terminalLines.length]);

  const getLineStyle = (line: string) => {
    if (line.startsWith("[PLANNING]")) return "text-muted-foreground";
    if (line.startsWith("[MAPPING]")) return "text-muted-foreground";
    if (line.startsWith("[SYNTHESIS]")) return "text-muted-foreground";
    if (line.startsWith("[RESULT]")) return "text-foreground";
    if (line.startsWith("[JUDGMENT]")) return "text-foreground font-medium";
    return "text-muted-foreground";
  };

  const getPrefixStyle = (line: string) => {
    if (line.startsWith("[PLANNING]")) return "text-foreground/60";
    if (line.startsWith("[MAPPING]")) return "text-foreground/60";
    if (line.startsWith("[SYNTHESIS]")) return "text-foreground/60";
    if (line.startsWith("[RESULT]")) return "text-primary";
    if (line.startsWith("[JUDGMENT]")) return "text-primary";
    return "text-foreground/60";
  };

  return (
    <div className="w-full">
      {/* Terminal Window */}
      <div className="border border-foreground/60 rounded bg-background overflow-hidden">
        {/* Terminal Header */}
        <div className="flex items-center gap-2 px-4 py-2.5 border-b border-foreground/20 bg-muted/20">
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-foreground/20" />
            <div className="w-2.5 h-2.5 rounded-full bg-foreground/20" />
            <div className="w-2.5 h-2.5 rounded-full bg-foreground/20" />
          </div>
          <span className="ml-2 text-xs text-muted-foreground font-mono">reasio analyst — live investigation</span>
        </div>
        
        {/* Terminal Body */}
        <div className="p-6 font-mono text-sm min-h-[200px]">
          {displayedLines.map((line, index) => {
            const prefix = line.match(/^\[.*?\]/)?.[0] || "";
            const rest = line.substring(prefix.length);
            return (
              <div key={index} className={`${getLineStyle(line)} leading-relaxed`}>
                <span className={getPrefixStyle(line)}>{prefix}</span>
                <span>{rest}</span>
              </div>
            );
          })}
          {isTyping && (
            <span className="inline-block w-2 h-4 bg-foreground/60 animate-pulse ml-0.5" />
          )}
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
    <div className="text-foreground">✓ Deterministic join verified</div>
  </div>
);

// Operational Skill Gallery
const SkillGallery = () => {
  const skills = [
    { 
      name: "Net Margin Auditor", 
      description: "Calculates true margin after returns, shipping, and payment processing fees.",
      version: "v2.3"
    },
    { 
      name: "Refund Outlier Detector", 
      description: "Flags campaigns with refund rates 2σ above your baseline.",
      version: "v1.8"
    },
    { 
      name: "90-Day LTV by Channel", 
      description: "Computes customer lifetime value segmented by acquisition source.",
      version: "v3.1"
    },
  ];

  return (
    <div className="grid md:grid-cols-3 gap-6">
      {skills.map((skill, index) => (
        <div key={index} className="border border-foreground/60 rounded bg-background p-6">
          <div className="flex items-center justify-between mb-3">
            <span className="font-mono text-xs text-muted-foreground">{skill.version}</span>
            <span className="text-xs text-muted-foreground uppercase tracking-wider">Skill</span>
          </div>
          <h3 className="font-mono text-foreground font-medium mb-2">{skill.name}</h3>
          <p className="text-sm text-muted-foreground">{skill.description}</p>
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
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="sm" onClick={openCalendly} className="gap-2 text-muted-foreground hover:text-foreground">
                <Play className="w-3 h-3" />
                See the Reasoning Engine
              </Button>
              <Button size="sm" onClick={openCalendly} className="gap-2">
                Audit Your True ROAS
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </nav>
      </div>

      {/* Spacer for fixed header */}
      <div className="h-20" />

      {/* Hero Section - The Execution Room */}
      <section>
        <div className="max-w-5xl mx-auto px-6 md:px-8 py-20 md:py-32">
          <div className="max-w-3xl mb-16">
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-foreground mb-6">
              Ads Manager says you're winning.<br />Your bank account says otherwise.
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 leading-relaxed">
              Stop scaling based on probabilistic guesses. Reasio performs <span className="text-foreground">deterministic joins</span> across your APIs to show you the true margin on every ad spend—with a full reasoning trace to prove the math.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="gap-2" onClick={openCalendly}>
                Audit Your True ROAS
                <ArrowRight className="w-4 h-4" />
              </Button>
              <Button variant="outline" size="lg" className="gap-2" onClick={openCalendly}>
                <Play className="w-4 h-4" />
                See the Reasoning Engine
              </Button>
            </div>
          </div>

          {/* Animated Terminal */}
          <ExecutionTerminal />

          {/* Result Indicators - Prominent trust builders */}
          <ResultIndicators />

          {/* Ask Input */}
          <AskInput />
        </div>
      </section>

      {/* No New Pixels Section */}
      <section className="border-t border-border">
        <div className="max-w-5xl mx-auto px-6 md:px-8 py-20 md:py-28">
          <SectionHeader 
            title="No New Pixels. No Guessing." 
            subtitle="Reasio doesn't need to 'warm up' or track users. It reasons over the ground-truth data already in your Shopify and Meta APIs."
          />
          
          <div className="max-w-3xl">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="border border-foreground/60 rounded bg-background p-6">
                <div className="font-mono text-xs text-muted-foreground uppercase tracking-wider mb-3">Traditional Pixel</div>
                <div className="font-mono text-sm text-muted-foreground space-y-2">
                  <div>⨯ Needs 7-14 days to "learn"</div>
                  <div>⨯ Blocked by iOS privacy</div>
                  <div>⨯ Probabilistic attribution</div>
                  <div>⨯ Platform-controlled</div>
                </div>
              </div>
              <div className="border border-foreground/60 rounded bg-background p-6">
                <div className="font-mono text-xs text-primary uppercase tracking-wider mb-3">Reasio</div>
                <div className="font-mono text-sm text-foreground space-y-2">
                  <div>✓ Answers in 10 minutes</div>
                  <div>✓ Privacy-proof (API-based)</div>
                  <div>✓ Deterministic joins</div>
                  <div>✓ You own the logic</div>
                </div>
              </div>
            </div>
          </div>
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
                  <span className="text-foreground text-lg">3.2x</span>
                </div>
                <div className="border-t border-foreground/20" />
                <div className="flex justify-between items-center gap-8">
                  <span className="text-muted-foreground">After returns (22%) and shipping, Reasio shows</span>
                  <span className="text-foreground text-lg">1.4x</span>
                </div>
              </div>
            </div>

            {/* Callout */}
            <div className="bg-muted/20 border border-foreground/30 rounded px-6 py-4">
              <p className="font-mono text-sm text-foreground">
                ⚠ You've been scaling a losing campaign. The reasoning trace shows exactly why.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Operational Skill Gallery */}
      <section className="border-t border-border">
        <div className="max-w-5xl mx-auto px-6 md:px-8 py-20 md:py-28">
          <SectionHeader 
            title="Skills as Assets" 
            subtitle="Durable units of expert logic that you own. Train once, reuse forever."
          />
          
          <SkillGallery />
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
                    <div className="font-medium text-foreground/80">Probabilistic Black Box</div>
                    <div>You see the chart, but not the math. Trust their algorithm.</div>
                  </td>
                  <td className="py-4 pl-4 text-foreground align-top">
                    <div className="font-medium">Deterministic Glass Box</div>
                    <div>Full reasoning trace shows exactly how the answer was reached.</div>
                  </td>
                </tr>
                <tr className="border-b border-border/30">
                  <td className="py-4 pr-4 text-foreground font-medium align-top">Logic Storage</td>
                  <td className="py-4 px-4 text-muted-foreground align-top">
                    <div className="font-medium text-foreground/80">Ephemeral</div>
                    <div>Knowledge is trapped in their UI. You can't export it.</div>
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
                    <div>You use their pre-built dashboards. Take it or leave it.</div>
                  </td>
                  <td className="py-4 pl-4 text-foreground align-top">
                    <div className="font-medium">Collaborative</div>
                    <div>Use the Skill Editor to teach the AI your specific business logic.</div>
                  </td>
                </tr>
                <tr>
                  <td className="py-4 pr-4 text-foreground font-medium align-top">Attribution</td>
                  <td className="py-4 px-4 text-muted-foreground align-top">
                    <div className="font-medium text-foreground/80">Proprietary Pixel Guesswork</div>
                    <div>Guessing based on pixel data and probabilistic models.</div>
                  </td>
                  <td className="py-4 pl-4 text-foreground align-top">
                    <div className="font-medium">Auditable Reasoning Trace</div>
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
            Join our early access for high-growth merchants who want answers, not dashboards.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="gap-2" onClick={openCalendly}>
              Audit Your True ROAS
              <ArrowRight className="w-4 h-4" />
            </Button>
            <Button variant="outline" size="lg" className="gap-2" onClick={openCalendly}>
              <Play className="w-4 h-4" />
              See the Reasoning Engine
            </Button>
          </div>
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
        <span className="text-sm font-medium">Audit Your ROAS</span>
      </button>
    </div>
  );
};

export default Ecommerce;
