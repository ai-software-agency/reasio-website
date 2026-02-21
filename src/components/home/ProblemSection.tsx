import { SectionHeader } from "./SectionHeader";

const DialogueCard = ({
  title,
  lines,
}: {
  title: string;
  lines: { speaker: string; text: string }[];
}) => (
  <div className="border border-border rounded bg-card p-6 h-full">
    <h3 className="font-semibold text-foreground text-sm uppercase tracking-wider mb-4">
      {title}
    </h3>
    <div className="space-y-4">
      {lines.map((line, i) => (
        <div key={i}>
          <span className="text-xs font-medium text-muted-foreground/70 block mb-1">
            {line.speaker}
          </span>
          <p className="text-sm text-muted-foreground leading-relaxed">{line.text}</p>
        </div>
      ))}
    </div>
  </div>
);

export const ProblemSection = () => {
  return (
    <section className="border-t border-border">
      <div className="max-w-5xl mx-auto px-6 md:px-8 py-20 md:py-28">
        <SectionHeader title="The dashboard backlog that never shrinks." />

        <div className="grid md:grid-cols-3 gap-6 mb-10">
          <DialogueCard
            title="Industrial Ops"
            lines={[
              { speaker: "Ops Manager", text: "'Can I see Line 3 temperatures with alerts over 80°C?'" },
              { speaker: "Engineering", text: "'Added to backlog. Probably 6 weeks.'" },
              { speaker: "Meanwhile", text: "Line 3 keeps running without proper oversight." },
            ]}
          />
          <DialogueCard
            title="EV Charging"
            lines={[
              { speaker: "Network Team", text: "'Why are we seeing failures we didn't predict?'" },
              { speaker: "Report arrives", text: "Three weeks later, in a spreadsheet." },
              { speaker: "Meanwhile", text: "Another charger goes down. $2,400 in lost revenue." },
            ]}
          />
          <DialogueCard
            title="E-commerce"
            lines={[
              { speaker: "Marketing", text: "'Are we actually making money on this ad spend?'" },
              { speaker: "Ad dashboard", text: "'Winning! Scale up!'" },
              { speaker: "Bank account", text: "'Not so much.'" },
            ]}
          />
        </div>

        <p className="text-sm text-muted-foreground text-center max-w-2xl mx-auto">
          The problem isn't bad engineering. It's speed mismatch. Operations need answers in minutes. Traditional analysis takes weeks.
        </p>
      </div>
    </section>
  );
};
