import { ArrowRight } from 'lucide-react';

interface DiagramProps {
  className?: string;
}

const SkillBlock = ({ version, label }: { version: string; label: string }) => (
  <div className="border border-border bg-background rounded px-3 py-2 flex items-center justify-between gap-4 text-sm">
    <span className="text-foreground font-medium">{label}</span>
    <span className="text-xs text-muted-foreground font-mono">{version}</span>
  </div>
);

const FlowArrow = () => (
  <div className="flex items-center justify-center px-2 md:px-4">
    <div className="flex items-center gap-1 text-muted-foreground/50">
      <div className="w-8 md:w-12 h-px bg-border" />
      <ArrowRight className="w-4 h-4" />
    </div>
  </div>
);

export const HeroDiagram = ({ className = '' }: DiagramProps) => {
  return (
    <div className={`w-full ${className}`}>
      {/* Main Flow Container */}
      <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-center gap-4 lg:gap-0">
        
        {/* Stage 1: Skills */}
        <div className="flex-1 max-w-xs">
          <div className="border border-border rounded-lg p-4 bg-muted/20">
            {/* Repository-like header */}
            <div className="flex items-center gap-2 mb-3 pb-3 border-b border-border">
              <div className="w-3 h-3 border border-logo-primary rounded-sm" />
              <span className="text-xs font-medium text-foreground uppercase tracking-wide">Skills</span>
            </div>
            
            {/* Stacked skill files */}
            <div className="space-y-2">
              <SkillBlock version="v2.1" label="usage_trend" />
              <SkillBlock version="v1.4" label="threshold_check" />
              <SkillBlock version="v3.0" label="anomaly_detect" />
            </div>
            
            {/* Caption */}
            <p className="text-xs text-muted-foreground mt-3 pt-3 border-t border-border">
              Executable expert logic
            </p>
          </div>
        </div>

        {/* Arrow 1 */}
        <div className="hidden lg:flex">
          <FlowArrow />
        </div>
        <div className="flex lg:hidden justify-center py-2">
          <ArrowRight className="w-4 h-4 text-muted-foreground/50 rotate-90" />
        </div>

        {/* Stage 2: Synthesis */}
        <div className="flex-1 max-w-xs">
          <div className="border-2 border-dashed border-border rounded-lg p-4 relative">
            {/* Constraint boundary label */}
            <div className="absolute -top-3 left-4 bg-background px-2">
              <span className="text-xs font-medium text-foreground uppercase tracking-wide">Synthesis</span>
            </div>
            
            {/* Composition visualization */}
            <div className="mt-2 space-y-3">
              {/* Data input indicator */}
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <div className="w-2 h-2 rounded-full bg-muted-foreground/30" />
                <span className="font-mono">live_data</span>
              </div>
              
              {/* Composition box */}
              <div className="border border-border rounded bg-background p-3">
                <div className="flex items-center justify-center gap-2">
                  <div className="flex -space-x-1">
                    <div className="w-6 h-6 border border-border rounded bg-muted flex items-center justify-center text-[10px] font-mono">s1</div>
                    <div className="w-6 h-6 border border-border rounded bg-muted flex items-center justify-center text-[10px] font-mono">s2</div>
                    <div className="w-6 h-6 border border-border rounded bg-muted flex items-center justify-center text-[10px] font-mono">s3</div>
                  </div>
                  <ArrowRight className="w-3 h-3 text-muted-foreground" />
                  <div className="w-6 h-6 border border-logo-primary rounded bg-background flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-logo-primary" />
                  </div>
                </div>
              </div>
              
              {/* Determinism indicator */}
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                <span>deterministic</span>
              </div>
            </div>
            
            {/* Caption */}
            <p className="text-xs text-muted-foreground mt-3 pt-3 border-t border-border">
              Bounded composition against live data
            </p>
          </div>
        </div>

        {/* Arrow 2 */}
        <div className="hidden lg:flex">
          <FlowArrow />
        </div>
        <div className="flex lg:hidden justify-center py-2">
          <ArrowRight className="w-4 h-4 text-muted-foreground/50 rotate-90" />
        </div>

        {/* Stage 3: Judgment */}
        <div className="flex-1 max-w-xs">
          <div className="border border-border rounded-lg overflow-hidden bg-background">
            {/* Header */}
            <div className="flex items-center gap-2 px-4 py-2 border-b border-border bg-muted/30">
              <div className="w-2 h-2 rounded-full bg-logo-primary" />
              <span className="text-xs font-medium text-foreground uppercase tracking-wide">Judgment</span>
            </div>
            
            {/* Structured output */}
            <div className="p-4 font-mono text-xs space-y-2">
              <div className="flex justify-between">
                <span className="text-muted-foreground">result</span>
                <span className="text-foreground">quota_exceeded</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">confidence</span>
                <span className="text-foreground">0.94</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">trace</span>
                <span className="text-foreground font-mono">8f3a2b1c</span>
              </div>
            </div>
            
            {/* Agent roles indicator */}
            <div className="px-4 py-2 border-t border-border bg-muted/20">
              <div className="flex items-center gap-3 text-[10px] text-muted-foreground">
                <span className="px-1.5 py-0.5 rounded bg-muted">Analyst</span>
                <span className="px-1.5 py-0.5 rounded bg-muted">Monitor</span>
                <span className="px-1.5 py-0.5 rounded bg-muted">Operator</span>
              </div>
            </div>
            
            {/* Caption */}
            <div className="px-4 py-3 border-t border-border">
              <p className="text-xs text-muted-foreground">
                Explainable, reusable conclusion
              </p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Bottom label */}
      <div className="flex justify-center mt-6">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <span className="w-8 h-px bg-border" />
          <span>Expert logic → Composed → Explainable output</span>
          <span className="w-8 h-px bg-border" />
        </div>
      </div>
    </div>
  );
};

export default HeroDiagram;
