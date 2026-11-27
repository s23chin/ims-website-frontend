import { Anchor } from "lucide-react";

const ports = [
  "JNPT", "Mumbai", "Mundra", "Hazira", "Kandla", "Pipavav",
  "Dahej", "Sikka", "Nhava Sheva", "Dighi", "Jaigarh", "Veraval",
];

export const Ticker = () => {
  const items = [...ports, ...ports];
  return (
    <section
      aria-label="Ports we serve"
      className="relative border-y border-border/60 bg-secondary/30 backdrop-blur py-5 overflow-hidden"
    >
      <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-background to-transparent z-10" />
      <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-background to-transparent z-10" />

      <div className="ticker-track flex gap-12 whitespace-nowrap will-change-transform">
        {items.map((p, i) => (
          <div key={i} className="flex items-center gap-3 text-muted-foreground">
            <Anchor className="h-4 w-4 text-primary" />
            <span className="font-display text-base md:text-lg font-medium tracking-wide">
              {p} Port
            </span>
            <span className="text-primary/40">•</span>
          </div>
        ))}
      </div>
    </section>
  );
};