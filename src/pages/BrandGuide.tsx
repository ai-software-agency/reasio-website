import { WordmarkPrimary } from '@/components/logos/WordmarkPrimary';
import { WordmarkBoxed } from '@/components/logos/WordmarkBoxed';
import { WordmarkBracketed } from '@/components/logos/WordmarkBracketed';
import { WordmarkCursor } from '@/components/logos/WordmarkCursor';
import { LogoMark } from '@/components/logos/LogoMark';

const SectionTitle = ({ children }: { children: React.ReactNode }) => (
  <h2 className="text-xl font-medium text-foreground border-b border-border pb-3 mb-6">
    {children}
  </h2>
);

const SubSection = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div className="mb-8">
    <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-4">{title}</h3>
    {children}
  </div>
);

const UsageList = ({ items }: { items: string[] }) => (
  <ul className="text-sm text-muted-foreground space-y-1 mt-2">
    {items.map((item, i) => (
      <li key={i} className="flex items-center gap-2">
        <span className="w-1 h-1 rounded-full bg-muted-foreground/50" />
        {item}
      </li>
    ))}
  </ul>
);

const LogoCard = ({ 
  children, 
  label, 
  dark = false 
}: { 
  children: React.ReactNode; 
  label?: string; 
  dark?: boolean;
}) => (
  <div className="flex flex-col">
    <div className={`h-24 rounded-lg border flex items-center justify-center px-8 ${
      dark ? 'bg-logo-primary border-logo-primary' : 'bg-surface-elevated border-border'
    }`}>
      <div className={dark ? 'invert' : ''}>
        {children}
      </div>
    </div>
    {label && <span className="text-xs text-muted-foreground mt-2">{label}</span>}
  </div>
);

const BrandGuide = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border">
        <div className="max-w-4xl mx-auto px-8 py-6 flex items-center justify-between">
          <WordmarkPrimary size="md" weight="medium" />
          <span className="text-sm text-muted-foreground">Brand Guidelines</span>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-8 py-16">
        {/* Brand Positioning */}
        <section className="mb-16">
          <SectionTitle>Brand Positioning</SectionTitle>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Company Name</p>
              <p className="text-2xl font-medium">Reasio</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Tagline</p>
              <p className="text-lg text-foreground">Operational reasoning, made executable.</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mt-8">
            <div>
              <p className="text-sm text-muted-foreground mb-2">Brand Traits</p>
              <div className="flex flex-wrap gap-2">
                {['Calm', 'Precise', 'Durable', 'Engineering-led'].map(trait => (
                  <span key={trait} className="px-3 py-1 text-sm bg-muted rounded-md text-foreground">
                    {trait}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-2">Tone</p>
              <p className="text-sm text-foreground">
                Literal, explainable, non-marketing, non-futuristic
              </p>
            </div>
          </div>
        </section>

        {/* Logo System */}
        <section className="mb-16">
          <SectionTitle>Logo System</SectionTitle>

          {/* Primary Wordmark */}
          <SubSection title="Primary Wordmark">
            <div className="grid md:grid-cols-2 gap-6">
              <LogoCard label="Light background">
                <WordmarkPrimary size="lg" weight="medium" />
              </LogoCard>
              <LogoCard label="Dark background" dark>
                <WordmarkPrimary size="lg" weight="medium" />
              </LogoCard>
            </div>
            <div className="mt-4 text-sm text-muted-foreground">
              <p>Lowercase. Neutral sans-serif. Balanced letter spacing. Monochrome-first. No decoration.</p>
            </div>
          </SubSection>

          {/* Primary Brand Lockup */}
          <SubSection title="Primary Brand Lockup">
            <div className="grid md:grid-cols-2 gap-6">
              <LogoCard label="Boxed dot + wordmark">
                <WordmarkBoxed size="lg" />
              </LogoCard>
              <LogoCard label="Dark variant" dark>
                <WordmarkBoxed size="lg" />
              </LogoCard>
            </div>
            <UsageList items={['Website hero', 'Pitch deck covers', 'Primary brand moments']} />
          </SubSection>

          {/* Secondary Wordmark */}
          <SubSection title="Secondary Wordmark">
            <LogoCard label="Wordmark only">
              <WordmarkPrimary size="lg" weight="medium" />
            </LogoCard>
            <UsageList items={['Navigation', 'Product UI', 'Documentation headers']} />
          </SubSection>

          {/* Structural Variant */}
          <SubSection title="Structural Variant (Editorial Use)">
            <LogoCard label="[reasio] — bounded artifact">
              <WordmarkBracketed size="lg" bracketStyle="square" />
            </LogoCard>
            <div className="mt-3 text-sm text-muted-foreground">
              <p className="mb-1">Use sparingly to imply:</p>
              <UsageList items={['Bounded artifact', 'Versioned object', 'Executable unit']} />
            </div>
          </SubSection>

          {/* Standalone Mark */}
          <SubSection title="Standalone Mark">
            <div className="grid md:grid-cols-3 gap-6">
              <LogoCard label="Boxed dot — 48px">
                <LogoMark size="lg" variant="boxed-dot" />
              </LogoCard>
              <LogoCard label="Boxed dot — 32px">
                <LogoMark size="md" variant="boxed-dot" />
              </LogoCard>
              <LogoCard label="Boxed dot — 24px">
                <LogoMark size="sm" variant="boxed-dot" />
              </LogoCard>
            </div>
            <UsageList items={['Favicon', 'App icon', 'Small constrained spaces']} />
            <p className="text-sm text-amber-600 mt-3">Do not introduce any other standalone symbols.</p>
          </SubSection>
        </section>

        {/* Execution Accents */}
        <section className="mb-16">
          <SectionTitle>Execution / Motion Accents</SectionTitle>
          <p className="text-sm text-muted-foreground mb-6">
            These are not logos. They are optional execution-state accents for animations, demos, and transitional UI moments.
          </p>

          <div className="grid md:grid-cols-2 gap-6">
            <LogoCard label="Block cursor — execution-ready state">
              <WordmarkCursor size="lg" cursorStyle="block" />
            </LogoCard>
            <LogoCard label="Line cursor — insertion / active state">
              <WordmarkCursor size="lg" cursorStyle="line" />
            </LogoCard>
          </div>

          <p className="text-sm text-amber-600 mt-4">Do not use these as static logos.</p>
        </section>

        {/* Disallowed */}
        <section className="mb-16">
          <SectionTitle>Explicitly Disallowed</SectionTitle>
          <div className="bg-muted/30 border border-border rounded-lg p-6">
            <p className="text-sm text-muted-foreground mb-4">Do not include or reference:</p>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {[
                'reasio*',
                'Superscript asterisks',
                '_reasio',
                '<reasio>',
                'reasio →',
                'Prompt-style marks',
                'Wildcard marks',
              ].map(item => (
                <span key={item} className="text-sm text-muted-foreground line-through decoration-red-400">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Color & Style */}
        <section className="mb-16">
          <SectionTitle>Color & Style</SectionTitle>
          
          <div className="grid md:grid-cols-3 gap-4 mb-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-logo-primary border border-border" />
              <div>
                <p className="text-sm font-medium">Primary</p>
                <p className="text-xs text-muted-foreground">#1a1a1a</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-background border border-border" />
              <div>
                <p className="text-sm font-medium">Background</p>
                <p className="text-xs text-muted-foreground">#ffffff</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-muted border border-border" />
              <div>
                <p className="text-sm font-medium">Muted</p>
                <p className="text-xs text-muted-foreground">#f4f4f5</p>
              </div>
            </div>
          </div>

          <div className="space-y-2 text-sm text-muted-foreground">
            <p>• Monochrome-first (black, white, neutral gray)</p>
            <p>• No gradients</p>
            <p>• No glow effects</p>
            <p>• No AI symbolism (brains, nodes, sparkles)</p>
          </div>
        </section>

        {/* Usage Examples */}
        <section className="mb-16">
          <SectionTitle>Usage Examples</SectionTitle>

          {/* Website Header */}
          <SubSection title="Website Header">
            <div className="border border-border rounded-lg overflow-hidden">
              <div className="bg-background px-6 py-4 border-b border-border flex items-center justify-between">
                <WordmarkPrimary size="sm" weight="medium" />
                <div className="flex gap-6 text-sm text-muted-foreground">
                  <span>Product</span>
                  <span>Docs</span>
                  <span>Pricing</span>
                </div>
              </div>
              <div className="bg-muted/20 h-32 flex items-center justify-center">
                <span className="text-xs text-muted-foreground">Page content</span>
              </div>
            </div>
          </SubSection>

          {/* GitHub README */}
          <SubSection title="GitHub README">
            <div className="border border-border rounded-lg overflow-hidden bg-background p-6 font-mono text-sm">
              <div className="flex items-center gap-3 mb-4">
                <LogoMark size="sm" variant="boxed-dot" />
                <span className="font-display text-lg font-medium tracking-logo">reasio</span>
              </div>
              <p className="text-muted-foreground mb-3">Operational reasoning, made executable.</p>
              <div className="flex gap-2">
                <span className="px-2 py-0.5 bg-muted rounded text-xs">MIT</span>
                <span className="px-2 py-0.5 bg-muted rounded text-xs">v1.0.0</span>
              </div>
            </div>
          </SubSection>

          {/* Pitch Deck Cover */}
          <SubSection title="Pitch Deck Cover">
            <div className="border border-logo-primary rounded-lg overflow-hidden bg-logo-primary p-12 flex flex-col items-center justify-center">
              <div className="invert">
                <WordmarkBoxed size="xl" />
              </div>
              <p className="text-white/60 text-sm mt-6">Operational reasoning, made executable.</p>
            </div>
          </SubSection>

          {/* Favicon */}
          <SubSection title="Favicon">
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded bg-muted flex items-center justify-center">
                  <LogoMark size="sm" variant="boxed-dot" />
                </div>
                <span className="text-sm text-muted-foreground">32×32</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-4 h-4 rounded bg-muted flex items-center justify-center p-0.5">
                  <div className="w-full h-full border border-logo-primary rounded-sm flex items-center justify-center">
                    <div className="w-1 h-1 rounded-full bg-logo-primary" />
                  </div>
                </div>
                <span className="text-sm text-muted-foreground">16×16</span>
              </div>
            </div>
          </SubSection>
        </section>

        {/* Final Note */}
        <section className="border-t border-border pt-8">
          <p className="text-sm text-muted-foreground leading-relaxed max-w-2xl">
            This brand guide reflects a system built for infrastructure software. 
            It prioritizes structure, explainability, and calm confidence over impression. 
            Reasio is a product engineers rely on—its identity should feel the same.
          </p>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border">
        <div className="max-w-4xl mx-auto px-8 py-6 flex items-center justify-between text-sm text-muted-foreground">
          <span>© Reasio</span>
          <span>Brand Guidelines v1.0</span>
        </div>
      </footer>
    </div>
  );
};

export default BrandGuide;
