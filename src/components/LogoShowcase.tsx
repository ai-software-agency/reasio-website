import WordmarkPrimary from './logos/WordmarkPrimary';
import WordmarkBracketed from './logos/WordmarkBracketed';
import WordmarkDot from './logos/WordmarkDot';
import WordmarkColon from './logos/WordmarkColon';
import WordmarkArrow from './logos/WordmarkArrow';
import WordmarkBoxed from './logos/WordmarkBoxed';
import WordmarkSlash from './logos/WordmarkSlash';
import WordmarkPipe from './logos/WordmarkPipe';
import WordmarkHash from './logos/WordmarkHash';
import WordmarkCaret from './logos/WordmarkCaret';
import WordmarkTilde from './logos/WordmarkTilde';
import WordmarkAt from './logos/WordmarkAt';
import WordmarkUnderscore from './logos/WordmarkUnderscore';
import WordmarkDoubleColon from './logos/WordmarkDoubleColon';
import WordmarkDash from './logos/WordmarkDash';
import WordmarkVersion from './logos/WordmarkVersion';
import WordmarkCursor from './logos/WordmarkCursor';
import WordmarkSemicolon from './logos/WordmarkSemicolon';
import WordmarkAsterisk from './logos/WordmarkAsterisk';
import LogoMark from './logos/LogoMark';
interface ShowcaseCardProps {
  label: string;
  description?: string;
  children: React.ReactNode;
  dark?: boolean;
}

const ShowcaseCard = ({ label, description, children, dark = false }: ShowcaseCardProps) => (
  <div className={`showcase-card flex flex-col ${dark ? 'bg-foreground' : ''}`}>
    <div className="section-label">{label}</div>
    <div className={`flex-1 flex items-center justify-center py-8 ${dark ? 'text-background' : ''}`}>
      {children}
    </div>
    {description && (
      <p className={`text-xs mt-4 ${dark ? 'text-muted' : 'text-muted-foreground'}`}>{description}</p>
    )}
  </div>
);

export const LogoShowcase = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border">
        <div className="container py-8">
          <div className="flex items-center gap-3 mb-2">
            <LogoMark size="md" variant="boxed-dot" />
            <span className="font-display text-xl font-medium tracking-logo">reasio</span>
          </div>
          <p className="text-muted-foreground text-sm max-w-xl">
            Logo system exploration for B2B infrastructure software. 
            Calm, precise, durable, engineering-led.
          </p>
        </div>
      </header>

      <main className="container py-12 space-y-16">
        {/* Primary Wordmarks */}
        <section>
          <h2 className="text-lg font-display font-medium mb-6">Primary Wordmarks</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <ShowcaseCard label="Standard" description="Clean lowercase with balanced letter-spacing">
              <WordmarkPrimary size="lg" weight="medium" />
            </ShowcaseCard>
            
            <ShowcaseCard label="Light" description="Lighter weight for refined applications">
              <WordmarkPrimary size="lg" weight="light" />
            </ShowcaseCard>
            
            <ShowcaseCard label="Semibold" description="Stronger presence for headers">
              <WordmarkPrimary size="lg" weight="semibold" />
            </ShowcaseCard>
          </div>
        </section>

        {/* Wordmarks with Structural Marks */}
        <section>
          <h2 className="text-lg font-display font-medium mb-6">Wordmarks with Structural Marks</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <ShowcaseCard label="Square Brackets" description="Suggests containment, versioning">
              <WordmarkBracketed size="lg" bracketStyle="square" />
            </ShowcaseCard>
            
            <ShowcaseCard label="Angle Brackets" description="CLI/code aesthetic">
              <WordmarkBracketed size="lg" bracketStyle="angle" />
            </ShowcaseCard>
            
            <ShowcaseCard label="Trailing Dot" description="Execution complete, status indicator">
              <WordmarkDot size="lg" dotPosition="suffix" />
            </ShowcaseCard>
            
            <ShowcaseCard label="Leading Dot" description="Bullet point, namespace style">
              <WordmarkDot size="lg" dotPosition="prefix" />
            </ShowcaseCard>
            
            <ShowcaseCard label="Trailing Colon" description="Key-value, configuration style">
              <WordmarkColon size="lg" colonPosition="suffix" />
            </ShowcaseCard>
            
            <ShowcaseCard label="Arrow" description="Direction, flow, execution">
              <WordmarkArrow size="lg" arrowStyle="right" />
            </ShowcaseCard>
            
            <ShowcaseCard label="Prompt" description="Terminal/CLI inspired">
              <WordmarkArrow size="lg" arrowStyle="prompt" />
            </ShowcaseCard>
            
            <ShowcaseCard label="Leading Slash" description="Path, route, namespace">
              <WordmarkSlash size="lg" />
            </ShowcaseCard>
            
            <ShowcaseCard label="Boxed Mark + Wordmark" description="Lockup with structural symbol">
              <WordmarkBoxed size="lg" />
            </ShowcaseCard>
          </div>
        </section>

        {/* Standalone Marks */}
        <section>
          <h2 className="text-lg font-display font-medium mb-6">Standalone Marks (Favicon, App Icon)</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <ShowcaseCard label="Boxed Dot" description="Primary mark — structure with presence">
              <div className="flex items-center gap-6">
                <LogoMark size="xl" variant="boxed-dot" />
                <LogoMark size="lg" variant="boxed-dot" />
                <LogoMark size="md" variant="boxed-dot" />
                <LogoMark size="sm" variant="boxed-dot" />
              </div>
            </ShowcaseCard>
            
            <ShowcaseCard label="Brackets" description="Minimal structural symbol">
              <div className="flex items-center gap-6">
                <LogoMark size="xl" variant="brackets" />
                <LogoMark size="lg" variant="brackets" />
                <LogoMark size="md" variant="brackets" />
                <LogoMark size="sm" variant="brackets" />
              </div>
            </ShowcaseCard>
            
            <ShowcaseCard label="R Minimal" description="Letterform fallback">
              <div className="flex items-center gap-6">
                <LogoMark size="xl" variant="r-minimal" />
                <LogoMark size="lg" variant="r-minimal" />
                <LogoMark size="md" variant="r-minimal" />
                <LogoMark size="sm" variant="r-minimal" />
              </div>
            </ShowcaseCard>
          </div>
        </section>

        {/* Dark Background */}
        <section>
          <h2 className="text-lg font-display font-medium mb-6">On Dark Background</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <ShowcaseCard label="Standard" dark>
              <span className="font-display text-4xl font-medium tracking-logo text-background">
                reasio
              </span>
            </ShowcaseCard>
            
            <ShowcaseCard label="Bracketed" dark>
              <span className="font-display text-4xl font-medium tracking-logo text-background">
                <span className="opacity-50">[</span>reasio<span className="opacity-50">]</span>
              </span>
            </ShowcaseCard>
            
            <ShowcaseCard label="Boxed Mark" dark>
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 border-2 border-background rounded flex items-center justify-center">
                  <span className="w-4 h-4 rounded-full bg-background" />
                </span>
                <span className="font-display text-4xl font-medium tracking-logo text-background">
                  reasio
                </span>
              </div>
            </ShowcaseCard>
          </div>
        </section>

        {/* Size Scale */}
        <section>
          <h2 className="text-lg font-display font-medium mb-6">Size Scale</h2>
          <div className="showcase-card">
            <div className="section-label">Legibility at various sizes</div>
            <div className="space-y-8 py-8">
              <div className="flex items-center gap-8">
                <span className="text-xs text-muted-foreground w-16">XL</span>
                <WordmarkPrimary size="xl" />
              </div>
              <div className="flex items-center gap-8">
                <span className="text-xs text-muted-foreground w-16">LG</span>
                <WordmarkPrimary size="lg" />
              </div>
              <div className="flex items-center gap-8">
                <span className="text-xs text-muted-foreground w-16">MD</span>
                <WordmarkPrimary size="md" />
              </div>
              <div className="flex items-center gap-8">
                <span className="text-xs text-muted-foreground w-16">SM</span>
                <WordmarkPrimary size="sm" />
              </div>
            </div>
          </div>
        </section>

        {/* Usage Context */}
        <section>
          <h2 className="text-lg font-display font-medium mb-6">Usage Context</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* GitHub README */}
            <div className="showcase-card">
              <div className="section-label">GitHub README</div>
              <div className="bg-surface-sunken rounded p-6 font-mono text-sm">
                <div className="flex items-center gap-2 mb-4">
                  <LogoMark size="sm" variant="boxed-dot" />
                  <span className="font-display font-medium tracking-logo">reasio</span>
                </div>
                <p className="text-muted-foreground text-xs leading-relaxed">
                  Infrastructure orchestration for modern teams.
                </p>
                <div className="flex gap-2 mt-4">
                  <span className="px-2 py-0.5 bg-muted rounded text-xs">v2.4.1</span>
                  <span className="px-2 py-0.5 bg-muted rounded text-xs">MIT</span>
                </div>
              </div>
            </div>

            {/* Website Header */}
            <div className="showcase-card">
              <div className="section-label">Website Header</div>
              <div className="border border-border rounded">
                <div className="flex items-center justify-between px-6 py-4 border-b border-border">
                  <div className="flex items-center gap-2">
                    <LogoMark size="sm" variant="boxed-dot" />
                    <span className="font-display font-medium tracking-logo">reasio</span>
                  </div>
                  <div className="flex items-center gap-6 text-sm text-muted-foreground">
                    <span>Docs</span>
                    <span>Pricing</span>
                    <span>Blog</span>
                  </div>
                </div>
                <div className="px-6 py-12 text-center">
                  <p className="text-muted-foreground text-xs">Hero content area</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Recommended System */}
        <section className="border-t border-border pt-12">
          <h2 className="text-lg font-display font-medium mb-6">Recommended Logo System</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="space-y-4">
              <div className="flex items-center gap-3 mb-6">
                <LogoMark size="lg" variant="boxed-dot" />
                <WordmarkPrimary size="lg" weight="medium" />
              </div>
              <p className="text-sm font-medium">Primary Lockup</p>
              <p className="text-xs text-muted-foreground">
                Boxed dot mark + wordmark. Use for hero sections, pitch decks, and primary brand moments.
              </p>
            </div>
            <div className="space-y-4">
              <div className="mb-6">
                <WordmarkPrimary size="lg" weight="medium" />
              </div>
              <p className="text-sm font-medium">Wordmark Only</p>
              <p className="text-xs text-muted-foreground">
                Clean wordmark for navigation, documentation headers, and inline references.
              </p>
            </div>
            <div className="space-y-4">
              <div className="mb-6">
                <LogoMark size="lg" variant="boxed-dot" />
              </div>
              <p className="text-sm font-medium">Mark Only</p>
              <p className="text-xs text-muted-foreground">
                Favicon, app icon, social media avatar, and constrained spaces.
              </p>
            </div>
          </div>
        </section>

        {/* Extended Symbol Exploration */}
        <section>
          <h2 className="text-lg font-display font-medium mb-2">Extended Symbol Exploration</h2>
          <p className="text-sm text-muted-foreground mb-6">
            Minimal structural symbols suggesting versioned artifacts or execution units. 
            Each symbol is optional and never overpowers the wordmark.
          </p>
          
          {/* Delimiter Symbols */}
          <h3 className="text-sm font-medium text-muted-foreground mb-4">Delimiters & Separators</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            <ShowcaseCard label="Pipe Prefix" description="CLI argument separator, stream operator">
              <WordmarkPipe size="lg" pipePosition="prefix" />
            </ShowcaseCard>
            
            <ShowcaseCard label="Pipe Suffix" description="Output redirection, pipeline">
              <WordmarkPipe size="lg" pipePosition="suffix" />
            </ShowcaseCard>
            
            <ShowcaseCard label="Double Colon" description="Namespace scope resolution">
              <WordmarkDoubleColon size="lg" colonPosition="prefix" />
            </ShowcaseCard>
            
            <ShowcaseCard label="Em Dash" description="Documentation flag style">
              <WordmarkDash size="lg" dashStyle="em" />
            </ShowcaseCard>
            
            <ShowcaseCard label="Double Dash" description="CLI long-form argument">
              <WordmarkDash size="lg" dashStyle="double" />
            </ShowcaseCard>
            
            <ShowcaseCard label="Semicolon" description="Statement termination, completion">
              <WordmarkSemicolon size="lg" />
            </ShowcaseCard>
          </div>

          {/* Version & Reference Symbols */}
          <h3 className="text-sm font-medium text-muted-foreground mb-4">Version & Reference</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            <ShowcaseCard label="Hash Prefix" description="Tag, issue reference, anchor">
              <WordmarkHash size="lg" hashPosition="prefix" />
            </ShowcaseCard>
            
            <ShowcaseCard label="At Symbol" description="Scoped package, user reference">
              <WordmarkAt size="lg" atPosition="prefix" />
            </ShowcaseCard>
            
            <ShowcaseCard label="Caret Up" description="Version range, pointer">
              <WordmarkCaret size="lg" caretStyle="up" />
            </ShowcaseCard>
            
            <ShowcaseCard label="Tilde Prefix" description="Approximate version, home path">
              <WordmarkTilde size="lg" tildePosition="prefix" />
            </ShowcaseCard>
            
            <ShowcaseCard label="Version v" description="Explicit version marker">
              <WordmarkVersion size="lg" versionStyle="v" />
            </ShowcaseCard>
            
            <ShowcaseCard label="Semver Style" description="Semantic version suffix">
              <WordmarkVersion size="lg" versionStyle="semver" />
            </ShowcaseCard>
          </div>

          {/* Execution & State Symbols */}
          <h3 className="text-sm font-medium text-muted-foreground mb-4">Execution & State</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            <ShowcaseCard label="Block Cursor" description="Active input, ready state">
              <WordmarkCursor size="lg" cursorStyle="block" />
            </ShowcaseCard>
            
            <ShowcaseCard label="Line Cursor" description="Minimal insertion point">
              <WordmarkCursor size="lg" cursorStyle="line" />
            </ShowcaseCard>
            
            <ShowcaseCard label="Underscore Suffix" description="Naming convention, incomplete">
              <WordmarkUnderscore size="lg" underscorePosition="suffix" />
            </ShowcaseCard>
            
            <ShowcaseCard label="Underscore Prefix" description="Private/internal marker">
              <WordmarkUnderscore size="lg" underscorePosition="prefix" />
            </ShowcaseCard>
            
            <ShowcaseCard label="Asterisk" description="Wildcard, modified state">
              <WordmarkAsterisk size="lg" asteriskPosition="suffix" />
            </ShowcaseCard>
            
            <ShowcaseCard label="Asterisk Superscript" description="Footnote, annotation style">
              <WordmarkAsterisk size="lg" asteriskPosition="superscript" />
            </ShowcaseCard>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border mt-16">
        <div className="container py-8">
          <p className="text-xs text-muted-foreground">
            Logo exploration for reasio · Typography: Space Grotesk · Monochrome-first system
          </p>
        </div>
      </footer>
    </div>
  );
};

export default LogoShowcase;
