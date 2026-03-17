import { useState, useMemo } from "react";
import { NewNavbar } from "@/components/home/NewNavbar";
import { NewFooter } from "@/components/home/NewFooter";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, ShoppingBag, Zap, Wrench } from "lucide-react";
import skillsCatalog from "@/data/skills-catalog.json";

declare global {
  interface Window {
    Calendly?: {
      initPopupWidget: (options: { url: string }) => void;
    };
  }
}

const openCalendly = () => {
  if (window.Calendly) {
    window.Calendly.initPopupWidget({ url: "https://calendly.com/bdeol2/quick-chat" });
  }
};

const categoryIcons: Record<string, React.ReactNode> = {
  ecommerce: <ShoppingBag className="w-5 h-5" />,
  "ev-charging": <Zap className="w-5 h-5" />,
  general: <Wrench className="w-5 h-5" />,
};

const categoryKeys = Object.keys(skillsCatalog.categories) as Array<
  keyof typeof skillsCatalog.categories
>;

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState(categoryKeys[0]);
  const [search, setSearch] = useState("");

  const category = skillsCatalog.categories[activeCategory];

  const filteredSkills = useMemo(() => {
    const q = search.toLowerCase().trim();
    if (!q) return category.skills;
    return category.skills.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q) ||
        s.useCases.some((u) => u.toLowerCase().includes(q))
    );
  }, [category, search]);

  return (
    <div className="min-h-screen bg-background">
      <NewNavbar onCtaClick={openCalendly} />
      <div className="h-20" />

      {/* Hero */}
      <section className="border-b border-border">
        <div className="max-w-5xl mx-auto px-6 md:px-8 py-16 md:py-24 text-center">
          <h1 className="font-display text-3xl md:text-5xl font-semibold text-foreground mb-4 tracking-tight">
            Pre-built Analytical Skills
          </h1>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Domain expertise as executable code.{" "}
            <span className="text-foreground font-medium">
              {skillsCatalog.stats.totalSkills}+ skills
            </span>{" "}
            for SaaS, E-commerce, and EV operations.
          </p>
        </div>
      </section>

      {/* Tabs + Content */}
      <section className="bg-muted/10">
        <div className="max-w-5xl mx-auto px-6 md:px-8 py-12 md:py-16">
          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2 mb-8">
            {categoryKeys.map((key) => {
              const cat = skillsCatalog.categories[key];
              const isActive = key === activeCategory;
              return (
                <button
                  key={key}
                  onClick={() => { setActiveCategory(key); setSearch(""); }}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${
                    isActive
                      ? "bg-foreground text-background shadow-md"
                      : "bg-card border border-border text-muted-foreground hover:text-foreground hover:border-muted-foreground/40"
                  }`}
                >
                  {categoryIcons[key]}
                  <span>{cat.name}</span>
                  <span className={`text-xs rounded-full px-2 py-0.5 ${
                    isActive ? "bg-background/20 text-background" : "bg-muted text-muted-foreground"
                  }`}>
                    {cat.skills.length}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Category Description */}
          <p className="text-muted-foreground text-sm mb-8 max-w-2xl">
            {category.description}
          </p>

          {/* Search */}
          <div className="relative mb-8 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search skills by name or use case…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
            />
          </div>

          {/* Skills Grid */}
          {filteredSkills.length === 0 ? (
            <p className="text-muted-foreground text-sm py-12 text-center">
              No skills match "{search}". Try a different search term.
            </p>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredSkills.map((skill) => (
                <div
                  key={skill.id}
                  className="bg-card border border-border rounded-lg p-6 flex flex-col transition-all hover:shadow-lg hover:shadow-foreground/5 hover:-translate-y-0.5 hover:border-muted-foreground/30"
                >
                  <h3 className="font-display font-semibold text-foreground text-base mb-2">
                    {skill.name}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4 line-clamp-3">
                    {skill.description}
                  </p>

                  <div className="flex-1">
                    <p className="text-xs font-medium text-foreground/70 uppercase tracking-wider mb-2">
                      Use Cases
                    </p>
                    <ul className="space-y-1.5 mb-4">
                      {skill.useCases.slice(0, 4).map((uc, i) => (
                        <li key={i} className="text-xs text-muted-foreground flex items-start gap-1.5">
                          <span className="text-primary mt-px">•</span>
                          {uc}
                        </li>
                      ))}
                      {skill.useCases.length > 4 && (
                        <li className="text-xs text-muted-foreground/60">
                          +{skill.useCases.length - 4} more
                        </li>
                      )}
                    </ul>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-3 border-t border-border">
                    {skill.dataSources.map((ds) => (
                      <Badge
                        key={ds}
                        variant="secondary"
                        className="text-[0.65rem] font-normal px-2 py-0.5"
                      >
                        {ds}
                      </Badge>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <NewFooter />
    </div>
  );
};

export default Skills;
