import { Zap, Globe2 } from "lucide-react";
import aboutBanner from "@/assets/bannernew1.png";

export const About = () => {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-cover bg-center bg-no-repeat py-14 md:py-16"
      style={{
        backgroundImage: `url(${aboutBanner})`,
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-[#071827]/45" />

      {/* Content */}
      <div className="container relative z-10 mx-auto px-4">
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">

          {/* LEFT TEXT */}
          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.25em] text-cyan-400">
              About Us
            </div>

            <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-white md:text-4xl">
              The chandler crews{" "}
              <span className="text-cyan-300">trust at berth.</span>
            </h2>

            <p className="mt-4 text-white/85 text-lg">
              Inport Marine Supply is a homegrown ship chandler operating across
              major Indian ports. We move fast, source smart and deliver on
              schedule.
            </p>

            <p className="mt-3 text-white/85 text-lg">
              From provisions to technical supplies — one team, one invoice.
            </p>
          </div>

          {/* RIGHT CARDS */}
          <div className="grid gap-2">

            {/* Card 1 */}
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-cyan-400/10 text-cyan-300">
                  <Zap className="h-4 w-4" />
                </div>

                <h3 className="text-lg font-semibold text-white">
                  Built for Speed
                </h3>
              </div>

              <p className="mt-2 text-sm text-slate-300">
                Response under 30 minutes. Fast sourcing & dispatch.
              </p>
            </div>

            {/* Card 2 */}
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-cyan-400/10 text-cyan-300">
                  <Globe2 className="h-4 w-4" />
                </div>

                <h3 className="text-lg font-semibold text-white">
                  Reliable Coverage
                </h3>
              </div>

              <p className="mt-2 text-sm text-slate-300">
                Strong presence across major Indian ports.
              </p>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};