import { Timer, BadgeIndianRupee, ShieldCheck, UserRound } from "lucide-react";
import whyUsBg from "@/assets/whyus.png";

const points = [
  {
    icon: Timer,
    title: "Timely Delivery",
    desc: "Synced with your ETA. We dispatch ahead of berthing so supplies arrive when you do.",
  },
  {
    icon: BadgeIndianRupee,
    title: "Competitive Pricing",
    desc: "Local sourcing, transparent quotes and no hidden surcharges — ever.",
  },
  {
    icon: ShieldCheck,
    title: "Quality Assurance",
    desc: "Documented checks on every batch. Cold-chain integrity for frozen and chilled goods.",
  },
  {
    icon: UserRound,
    title: "Single Point of Contact",
    desc: "One coordinator from request to delivery. No handoffs, no missed details.",
  },
];

export const WhyUs = () => {
  return (
    <section
      id="why"
      className="relative overflow-hidden bg-cover bg-center bg-no-repeat py-10 md:py-12"
      style={{ backgroundImage: `url(${whyUsBg})` }}
    >
      <div className="absolute inset-0 bg-[#031827]/45" />

      <div className="container relative z-10 mx-auto px-4">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left Content */}
          <div className="lg:col-span-4">
            <div className="text-xs font-semibold uppercase tracking-[0.25em] text-cyan-400">
              Why us
            </div>

            <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-white md:text-4xl">
              Built around how ships{" "}
              <span className="text-cyan-300">actually work.</span>
            </h2>

            <p className="mt-4 text-base text-slate-300">
              Four promises we keep on every supply, every port, every vessel.
            </p>
          </div>

          {/* Cards */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
            {points.map((p, i) => (
              <div
                key={p.title}
                className="relative min-h-[180px] overflow-hidden rounded-2xl border border-white/10 bg-[#071827]/80 p-5 shadow-xl transition hover:-translate-y-1 hover:border-cyan-400"
              >
                {/* Number */}
                <div className="absolute -right-4 -top-4 font-display text-6xl font-bold text-cyan-400/10">
                  0{i + 1}
                </div>

                {/* Icon */}
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-400/10 text-cyan-300">
                  <p.icon className="h-4 w-4" />
                </div>

                {/* Title */}
                <h3 className="mt-4 font-display text-lg font-semibold text-white">
                  {p.title}
                </h3>

                {/* Description */}
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {p.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};