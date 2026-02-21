import { SectionHeader } from "./SectionHeader";

const reasons = [
  { title: "Self-Service by Design", desc: "Ops teams build their own dashboards. No engineering tickets. No waiting." },
  { title: "Context-Aware", desc: "Understands your domain. 'High temperature' means different things for different equipment." },
  { title: "Works With Your Stack", desc: "MQTT, Kafka, REST, databases. Use what you already have." },
  { title: "Fast. Really Fast.", desc: "60 seconds from question to working dashboard. Not 6 weeks." },
];

export const WhyReasio = () => {
  return (
    <section className="border-t border-border">
      <div className="max-w-5xl mx-auto px-6 md:px-8 py-20 md:py-28">
        <SectionHeader title="Why teams choose Reasio." />
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8">
          {reasons.map((r, i) => (
            <div key={i}>
              <h3 className="font-medium text-foreground text-sm mb-2">{r.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{r.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
