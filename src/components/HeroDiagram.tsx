import { ArrowRight } from 'lucide-react';

interface DiagramProps {
  className?: string;
}

// Simple skill artifact - just a label, calm and structural
const SkillArtifact = ({ label }: { label: string }) => (
  <div className="border border-foreground/60 bg-background px-4 py-2.5">
    <span className="text-foreground font-mono text-sm">{label}</span>
  </div>
);

const FlowArrow = () => (
  <div className="hidden lg:flex items-center justify-center px-8">
    <div className="flex items-center gap-1">
      <div className="w-12 h-px bg-foreground/40" />
      <ArrowRight className="w-4 h-4 text-foreground/40" strokeWidth={1.5} />
    </div>
  </div>
);

const MobileFlowArrow = () => (
  <div className="flex lg:hidden justify-center py-6">
    <div className="flex flex-col items-center gap-1">
      <div className="w-px h-6 bg-foreground/40" />
      <ArrowRight className="w-4 h-4 text-foreground/40 rotate-90" strokeWidth={1.5} />
    </div>
  </div>
);

export const HeroDiagram = ({ className = '' }: DiagramProps) => {
  return (
    <div className={`w-full ${className}`}>
      {/* Main Flow Container */}
      <div className="flex flex-col lg:flex-row items-stretch lg:items-start justify-center gap-0">
        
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
          <div className="border border-foreground/60 bg-muted/10 p-6">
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
        <div className="flex-1 max-w-xs">
          <div className="text-xs font-medium text-muted-foreground uppercase tracking-widest mb-4">
            Judgment
          </div>
          <div className="border border-foreground/60 bg-background p-6">
            <div className="font-mono text-sm space-y-3">
              <div className="flex justify-between">
                <span className="text-muted-foreground">result</span>
                <span className="text-foreground">quota_exceeded</span>
              </div>
              <div className="flex justify-between">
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
