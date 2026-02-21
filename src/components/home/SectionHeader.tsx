interface SectionHeaderProps {
  title: string;
  subtitle?: string;
}

export const SectionHeader = ({ title, subtitle }: SectionHeaderProps) => (
  <div className="mb-8">
    <h2 className="text-2xl md:text-3xl font-medium text-foreground mb-2">{title}</h2>
    {subtitle && <p className="text-lg text-muted-foreground">{subtitle}</p>}
  </div>
);
