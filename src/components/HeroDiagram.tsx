import { ArrowRight } from 'lucide-react';

interface DiagramProps {
  className?: string;
}

const SkillArtifact = ({ label, version }: { label: string; version: string }) => (
  <div className="border-2 border-foreground bg-background px-4 py-3 flex items-center justify-between gap-6">
    <span className="text-foreground font-medium text-base tracking-tight">{label}</span>
    <span className="text-xs text-muted-foreground font-mono">{version}</span>
  </div>
);

const FlowArrow = () => (
  <div className="hidden lg:flex items-center justify-center px-6">
    <div className="flex items-center gap-1">
      <div className="w-16 h-0.5 bg-foreground" />
      <ArrowRight className="w-5 h-5 text-foreground" strokeWidth={2} />
    </div>
  </div>
);

const MobileFlowArrow = () => (
  <div className="flex lg:hidden justify-center py-4">
    <div className="flex flex-col items-center gap-1">
      <div className="w-0.5 h-8 bg-foreground" />
      <ArrowRight className="w-5 h-5 text-foreground rotate-90" strokeWidth={2} />
    </div>
  </div>
);

export const HeroDiagram = ({ className = '' }: DiagramProps) => {
  return (
    <div className={`w-full ${className}`}>
      {/* Main Flow Container */}
      <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-center gap-0">
        
        {/* Stage 1: Skills */}
        <div className="flex-1 max-w-sm">
          <div className="border-2 border-foreground p-6 bg-background">
            {/* Header */}
            <div className="flex items-center gap-3 mb-6 pb-4 border-b-2 border-foreground">
              <div className="w-3 h-3 border-2 border-foreground" />
              <span className="text-sm font-semibold text-foreground uppercase tracking-widest">Skills</span>
            </div>
            
            {/* Skill artifacts - fewer, bolder */}
            <div className="space-y-3">
              <SkillArtifact label="usage_trend" version="v2.1" />
              <SkillArtifact label="threshold_check" version="v1.4" />
              <SkillArtifact label="anomaly_detect" version="v3.0" />
            </div>
            
            {/* Caption */}
            <p className="text-xs text-muted-foreground mt-6 pt-4 border-t border-border font-medium uppercase tracking-wide">
              Executable expert logic
            </p>
          </div>
        </div>

        <FlowArrow />
        <MobileFlowArrow />

        {/* Stage 2: Synthesis */}
        <div className="flex-1 max-w-sm">
          <div className="border-2 border-dashed border-foreground p-6 relative bg-background">
            {/* Boundary label */}
            <div className="absolute -top-3 left-6 bg-background px-2">
              <span className="text-sm font-semibold text-foreground uppercase tracking-widest">Synthesis</span>
            </div>
            
            {/* Composition visualization */}
            <div className="mt-4 space-y-5">
              {/* Input indicator */}
              <div className="flex items-center gap-3 text-sm text-muted-foreground font-mono">
                <div className="w-2.5 h-2.5 bg-muted-foreground/40" />
                <span>live_data</span>
              </div>
              
              {/* Composition block - stronger enclosure */}
              <div className="border-2 border-foreground bg-muted/30 p-5">
                <div className="flex items-center justify-center gap-4">
                  <div className="flex -space-x-1.5">
                    <div className="w-8 h-8 border-2 border-foreground bg-background flex items-center justify-center text-xs font-mono font-semibold">s1</div>
                    <div className="w-8 h-8 border-2 border-foreground bg-background flex items-center justify-center text-xs font-mono font-semibold">s2</div>
                    <div className="w-8 h-8 border-2 border-foreground bg-background flex items-center justify-center text-xs font-mono font-semibold">s3</div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-foreground" strokeWidth={2.5} />
                  <div className="w-8 h-8 border-2 border-foreground bg-foreground flex items-center justify-center">
                    <div className="w-2.5 h-2.5 bg-background" />
                  </div>
                </div>
              </div>
              
              {/* Determinism indicator */}
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <div className="w-2 h-2 bg-foreground" />
                <span className="font-medium">deterministic</span>
              </div>
            </div>
            
            {/* Caption */}
            <p className="text-xs text-muted-foreground mt-6 pt-4 border-t border-border font-medium uppercase tracking-wide">
              Bounded composition
            </p>
          </div>
        </div>

        <FlowArrow />
        <MobileFlowArrow />

        {/* Stage 3: Judgment — single dominant artifact */}
        <div className="flex-1 max-w-sm">
          <div className="border-2 border-foreground bg-background">
            {/* Header bar */}
            <div className="flex items-center gap-3 px-6 py-4 border-b-2 border-foreground bg-foreground text-background">
              <div className="w-2.5 h-2.5 bg-background" />
              <span className="text-sm font-semibold uppercase tracking-widest">Judgment</span>
            </div>
            
            {/* Single dominant output - not multiple competing fields */}
            <div className="p-6">
              <div className="font-mono text-base space-y-2">
                <div className="flex justify-between items-baseline">
                  <span className="text-muted-foreground text-sm">result</span>
                  <span className="text-foreground font-semibold text-lg">quota_exceeded</span>
                </div>
                <div className="flex justify-between items-baseline pt-3 border-t border-border">
                  <span className="text-muted-foreground text-sm">confidence</span>
                  <span className="text-foreground font-semibold">0.94</span>
                </div>
                <div className="flex justify-between items-baseline pt-3 border-t border-border">
                  <span className="text-muted-foreground text-sm">trace</span>
                  <span className="text-foreground font-mono text-sm">8f3a2b1c</span>
                </div>
              </div>
            </div>
            
            {/* Caption */}
            <div className="px-6 py-4 border-t-2 border-foreground bg-muted/20">
              <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide">
                Explainable output
              </p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Bottom label - simplified */}
      <div className="flex justify-center mt-10">
        <div className="flex items-center gap-4 text-sm text-muted-foreground font-medium">
          <span className="w-12 h-0.5 bg-border" />
          <span className="uppercase tracking-widest text-xs">Expert logic → Composed → Explainable</span>
          <span className="w-12 h-0.5 bg-border" />
        </div>
      </div>
    </div>
  );
};

export default HeroDiagram;
