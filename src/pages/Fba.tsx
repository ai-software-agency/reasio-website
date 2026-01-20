import { useState, useEffect, KeyboardEvent } from 'react';
import { WordmarkBoxed } from "@/components/logos/WordmarkBoxed";
import { Navbar } from "@/components/Navbar";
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

// Animated Terminal Window - FBA Edition
const ExecutionTerminal = () => {
  const [displayedLines, setDisplayedLines] = useState<string[]>([]);
  const [currentLineIndex, setCurrentLineIndex] = useState(0);
  const [currentCharIndex, setCurrentCharIndex] = useState(0);
  const [isTyping, setIsTyping] = useState(true);

  const terminalLines = [
    { prefix: "[PLANNING]", text: " Syncing Amazon SP-API for last 30 days...", delay: 40 },
    { prefix: "[MAPPING]", text: " Importing COGS.csv and reconciling landed costs...", delay: 35 },
    { prefix: "[SYNTHESIS]", text: " Auditing Referral Fees, FBA Fees, and Storage Drain...", delay: 35 },
    { prefix: "[RESULT]", text: ' FINDING: SKU "ABC-123" | Amazon Profit: $4,200 | True Net: -$340', delay: 30 },
    { prefix: "[JUDGMENT]", text: " 3 SKUs identified with negative margin. Suggest: LIQUIDATE.", delay: 30 },
  ];

  useEffect(() => {
    if (currentLineIndex >= terminalLines.length) {
      setIsTyping(false);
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
      <div className="border border-foreground/60 rounded bg-background overflow-hidden">
        <div className="flex items-center gap-2 px-4 py-2.5 border-b border-foreground/20 bg-muted/20">
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-foreground/20" />
            <div className="w-2.5 h-2.5 rounded-full bg-foreground/20" />
            <div className="w-2.5 h-2.5 rounded-full bg-foreground/20" />
          </div>
          <span className="ml-2 text-xs text-muted-foreground font-mono">reasio analyst — fba margin audit</span>
        </div>
        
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
          placeholder="What's my true net margin after all Amazon fees?"
          className="w-full bg-transparent border-b border-foreground/30 font-mono text-lg md:text-xl text-foreground py-2 focus:outline-none focus:border-foreground/60 placeholder:text-muted-foreground/50"
        />
        <span className="absolute right-0 top-1/2 -translate-y-1/2 w-0.5 h-6 bg-foreground animate-pulse" />
      </div>
      <p className="text-xs text-muted-foreground/60 mt-2">Press Enter to get started</p>
    </div>
  );
};

// Result indicators
const ResultIndicators = () => (
  <div className="mt-10 font-mono text-sm space-y-1.5">
    <div className="text-foreground">✓ Judgment produced</div>
    <div className="text-foreground">✓ Reasoning trace attached</div>
    <div className="text-foreground">✓ Landed costs reconciled</div>
    <div className="text-foreground">✓ Amazon fees audited</div>
  </div>
);

// FBA Skill Gallery
const SkillGallery = () => {
  const skills = [
    { 
      name: "Landed Cost Auditor", 
      description: "Reconciles invoices + freight + Amazon fees to reveal true product costs.",
      version: "v2.1"
    },
    { 
      name: "Supplier Price-Creep Detector", 
      description: "Alerts you when COGS trends upward across supplier invoices.",
      version: "v1.5"
    },
    { 
      name: "PPC Profit Reconciler", 
      description: "Shows PPC performance after true product costs, not gross revenue.",
      version: "v2.8"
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

const Fba = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar onCtaClick={openCalendly} />

      {/* Spacer for fixed header */}
      <div className="h-20" />

      {/* Hero Section - The AI CFO Investigation */}
      <section>
        <div className="max-w-5xl mx-auto px-6 md:px-8 py-20 md:py-32">
          <div className="max-w-3xl mb-16">
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-foreground mb-6">
              Amazon says you're profitable.<br />Your business is losing money.
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 leading-relaxed">
              Stop reordering your worst-performing SKUs. Reasio connects to the Amazon SP-API and your COGS data to reveal your <span className="text-foreground">true net margin</span> after every hidden fee—from inbound shipping to storage drain.
            </p>
            <Button size="lg" className="gap-2" onClick={openCalendly}>
              Audit Your Portfolio
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>

          {/* Animated Terminal */}
          <ExecutionTerminal />

          {/* Result Indicators */}
          <ResultIndicators />

          {/* Ask Input */}
          <AskInput />
        </div>
      </section>

      {/* No Manual Spreadsheets Section */}
      <section className="border-t border-border">
        <div className="max-w-5xl mx-auto px-6 md:px-8 py-20 md:py-28">
          <SectionHeader 
            title="No More Stale Spreadsheets. No Manual Entry." 
            subtitle="Reasio replaces your weekly 'Excel Hell' of manually calculating margins. It reasons over ground-truth data from Amazon and your supplier invoices in real-time."
          />
          
          <div className="max-w-3xl">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="border border-foreground/60 rounded bg-background p-6">
                <div className="font-mono text-xs text-muted-foreground uppercase tracking-wider mb-3">Manual Spreadsheet</div>
                <div className="font-mono text-sm text-muted-foreground space-y-2">
                  <div>⨯ Weekly data entry ritual</div>
                  <div>⨯ Stale by the time you act</div>
                  <div>⨯ Error-prone formulas</div>
                  <div>⨯ No audit trail</div>
                </div>
              </div>
              <div className="border border-foreground/60 rounded bg-background p-6">
                <div className="font-mono text-xs text-primary uppercase tracking-wider mb-3">Reasio</div>
                <div className="font-mono text-sm text-foreground space-y-2">
                  <div>✓ Real-time API sync</div>
                  <div>✓ Always current data</div>
                  <div>✓ Deterministic logic</div>
                  <div>✓ Full reasoning trace</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Gap Section - Why Amazon Seller Central is Lying */}
      <section className="border-t border-border">
        <div className="max-w-5xl mx-auto px-6 md:px-8 py-20 md:py-28">
          <SectionHeader title="The Gap: Why Amazon Seller Central is lying." />
          
          <div className="max-w-2xl">
            {/* Comparison callout */}
            <div className="border border-foreground/60 bg-background rounded p-6 mb-8">
              <div className="font-mono text-sm space-y-4">
                <div className="flex justify-between items-center gap-8">
                  <span className="text-muted-foreground">Amazon Dashboard Profit</span>
                  <span className="text-foreground text-lg">$47,230</span>
                </div>
                <div className="border-t border-foreground/20" />
                <div className="flex justify-between items-center gap-8">
                  <span className="text-muted-foreground">Reasio True Net Profit (After COGS, Freight, and Prep)</span>
                  <span className="text-foreground text-lg">$28,450</span>
                </div>
              </div>
            </div>

            {/* Callout */}
            <div className="bg-muted/20 border border-foreground/30 rounded px-6 py-4">
              <p className="font-mono text-sm text-foreground">
                ⚠ You've been reordering products that lose money on every sale.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FBA Skills Gallery */}
      <section className="border-t border-border">
        <div className="max-w-5xl mx-auto px-6 md:px-8 py-20 md:py-28">
          <SectionHeader 
            title="Skills as Assets" 
            subtitle="Durable units of expert logic that you own. Train once, reuse forever."
          />
          
          <SkillGallery />
        </div>
      </section>

      {/* Competitor Comparison Table */}
      <section className="border-t border-border">
        <div className="max-w-5xl mx-auto px-6 md:px-8 py-20 md:py-28">
          <SectionHeader 
            title="Standard dashboards vs. AI-powered reasoning." 
            subtitle="While Sellerboard and Helium 10 show static charts, Reasio provides a Reasoning Trace for every answer."
          />

          <div className="max-w-4xl overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border/50">
                  <th className="text-left py-3 pr-4 font-normal text-muted-foreground/70 uppercase tracking-wider text-xs">
                    Metric
                  </th>
                  <th className="text-left py-3 px-4 font-normal text-muted-foreground/70 uppercase tracking-wider text-xs">
                    Standard Dashboards
                  </th>
                  <th className="text-left py-3 pl-4 font-medium text-foreground">
                    <WordmarkBoxed size="sm" />
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border/30">
                  <td className="py-4 pr-4 text-foreground font-medium align-top">Data Entry</td>
                  <td className="py-4 px-4 text-muted-foreground align-top">
                    <div className="font-medium text-foreground/80">Manual COGS Entry</div>
                    <div>You input your costs manually. Hope you didn't make a typo.</div>
                  </td>
                  <td className="py-4 pl-4 text-foreground align-top">
                    <div className="font-medium">Deterministic API + CSV Joins</div>
                    <div>Automated ingestion from SP-API, supplier CSVs, and freight invoices.</div>
                  </td>
                </tr>
                <tr className="border-b border-border/30">
                  <td className="py-4 pr-4 text-foreground font-medium align-top">Insight</td>
                  <td className="py-4 px-4 text-muted-foreground align-top">
                    <div className="font-medium text-foreground/80">Static Charts (You Interpret)</div>
                    <div>Dashboards show data. You figure out what it means.</div>
                  </td>
                  <td className="py-4 pl-4 text-foreground align-top">
                    <div className="font-medium">Reasoned Judgments (Actionable)</div>
                    <div>AI synthesizes data into specific recommendations: LIQUIDATE, REORDER, PAUSE.</div>
                  </td>
                </tr>
                <tr>
                  <td className="py-4 pr-4 text-foreground font-medium align-top">Auditability</td>
                  <td className="py-4 px-4 text-muted-foreground align-top">
                    <div className="font-medium text-foreground/80">None</div>
                    <div>No way to see how the numbers were calculated.</div>
                  </td>
                  <td className="py-4 pl-4 text-foreground align-top">
                    <div className="font-medium">Full Reasoning Trace Attached</div>
                    <div>Every judgment shows the exact data sources and logic used.</div>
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
            Ready to see your true Amazon margins?
          </h2>
          <p className="text-base md:text-lg text-muted-foreground mb-10 max-w-xl mx-auto">
            Join FBA sellers who stopped reordering losers and started scaling winners.
          </p>
          <Button size="lg" className="gap-2" onClick={openCalendly}>
            Audit Your Portfolio
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-logo-primary text-white">
        <div className="max-w-5xl mx-auto px-6 md:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <WordmarkBoxed size="md" />
            <p className="text-sm text-white/60">
              © 2026 Reasio. Operational reasoning, made executable.
            </p>
          </div>
        </div>
      </footer>

      {/* Floating CTA Button */}
      <Button 
        size="lg" 
        className="fixed bottom-4 right-6 gap-2 shadow-lg z-40"
        onClick={openCalendly}
      >
        <Calendar className="w-4 h-4" />
        Book a tour
      </Button>
    </div>
  );
};

export default Fba;
