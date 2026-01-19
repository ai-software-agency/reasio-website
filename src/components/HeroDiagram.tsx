import { ArrowRight } from 'lucide-react';

interface DiagramProps {
  className?: string;
}

// Simple skill artifact - just a label, calm and structural
const SkillArtifact = ({ label }: { label: string }) => (
  <div className="border border-foreground/60 bg-background px-4 py-2.5 rounded">
    <span className="text-foreground font-mono text-sm">{label}</span>
  </div>
);

const FlowArrow = () => (
  <div className="hidden lg:flex items-center justify-center px-8">
    <svg width="64" height="16" viewBox="0 0 64 16" fill="none" className="text-foreground/40">
      <line x1="0" y1="8" x2="56" y2="8" stroke="currentColor" strokeWidth="1" />
      <path d="M56 8L50 4M56 8L50 12" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
    </svg>
  </div>
);

const MobileFlowArrow = () => (
  <div className="flex lg:hidden w-full justify-center py-6">
    <svg width="16" height="40" viewBox="0 0 16 40" fill="none" className="text-foreground/40">
      <line x1="8" y1="0" x2="8" y2="32" stroke="currentColor" strokeWidth="1" />
      <path d="M8 32L4 26M8 32L12 26" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
    </svg>
  </div>
);

export const HeroDiagram = ({ className = '' }: DiagramProps) => {
  return (
    <div className={`w-full ${className}`}>
      {/* Main Flow Container */}
      <div className="flex flex-col lg:flex-row items-center lg:items-start justify-center gap-0">
        
        {/* Stage 1: Skills — stack of simple artifacts */}
        <div className="flex-1 max-w-xs">
          <div className="text-xs font-medium text-muted-foreground uppercase tracking-widest mb-4">
            Skills
          </div>
          <div className="space-y-2">
            <SkillArtifact label="usage_trend" />
            <SkillArtifact label="threshold_check" />
          </div>
        </div>

        <FlowArrow />
        <MobileFlowArrow />

        {/* Stage 2: Synthesis — one bounded container */}
        <div className="flex-1 max-w-xs">
          <div className="text-xs font-medium text-muted-foreground uppercase tracking-widest mb-4">
            Synthesis
          </div>
          <div className="border border-foreground/60 bg-muted/10 p-6 rounded">
            <div className="flex items-center justify-center gap-3 text-sm font-mono text-muted-foreground">
              <span>skills</span>
              <span className="text-foreground/40">+</span>
              <span>data</span>
              <ArrowRight className="w-3 h-3 text-foreground/40 mx-2" strokeWidth={1.5} />
              <span className="text-foreground">output</span>
            </div>
          </div>
        </div>

        <FlowArrow />
        <MobileFlowArrow />

        {/* Stage 3: Judgment — one clean output */}
        <div className="flex-1 max-w-xs lg:min-w-[280px]">
          <div className="text-xs font-medium text-muted-foreground uppercase tracking-widest mb-4">
            Judgment
          </div>
          <div className="border border-foreground/60 bg-background p-6 rounded">
            <div className="font-mono text-sm space-y-3">
              <div className="flex justify-between gap-6">
                <span className="text-muted-foreground">result</span>
                <span className="text-foreground">quota_exceeded</span>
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

export default HeroDiagram;
