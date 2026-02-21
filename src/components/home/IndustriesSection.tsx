import { Factory, Zap, ShoppingCart, Truck, Building2, Cpu } from "lucide-react";
import { SectionHeader } from "./SectionHeader";

const industries = [
  { icon: Factory, title: "Manufacturing Operations", desc: "Line monitoring, quality control, production analytics" },
  { icon: Zap, title: "EV Charging & Energy", desc: "Charger health, grid management, predictive maintenance" },
  { icon: ShoppingCart, title: "E-commerce & DTC Brands", desc: "True profitability, multi-channel analytics, ad ROI" },
  { icon: Truck, title: "Fleet & Logistics", desc: "Vehicle tracking, route optimization, sensor monitoring" },
  { icon: Building2, title: "Smart Buildings", desc: "Facility operations, HVAC monitoring, energy usage" },
  { icon: Cpu, title: "Industrial IoT", desc: "Sensor networks, edge computing, real-time alerts" },
];

export const IndustriesSection = () => {
  return (
    <section className="border-t border-border">
      <div className="max-w-5xl mx-auto px-6 md:px-8 py-20 md:py-28">
        <SectionHeader title="Built by operators. Used across industries." />
        <p className="text-base text-muted-foreground leading-relaxed max-w-2xl mb-10">
          We spent 10+ years building and running industrial operations. EV charging networks. Manufacturing plants. We built Reasio because we were tired of filing tickets for simple questions.
        </p>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {industries.map((item, i) => (
            <div key={i} className="border border-border rounded bg-card p-6">
              <item.icon className="w-5 h-5 text-foreground/70 mb-3" strokeWidth={1.5} />
              <h3 className="font-medium text-foreground text-sm mb-1">{item.title}</h3>
              <p className="text-sm text-muted-foreground">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
