import indiaMap from "@/assets/india-map (3).png";
import { Anchor } from "lucide-react";
import img from "@/assets/vesselsimage.png";


  const ports = [
  {
    name: "Kandla",
    direction: "West Coast • Gujarat",
    top: "47%",
    left: "17%",
    map: "https://www.google.com/maps/dir/?api=1&destination=Kandla+Port",
  },
  {
    name: "Mundra",
    direction: "West Coast • Gujarat",
    top: "40%",
    left: "14%",
    map: "https://www.google.com/maps/dir/?api=1&destination=Mundra+Port",
  },
  {
    name: "Hazira",
    direction: "West Coast • Gujarat",
    top: "52%",
    left: "18%",
    map: "https://www.google.com/maps/dir/?api=1&destination=Hazira+Port",
  },
  {
    name: "Bhavnagar",
    direction: "West Coast • Gujarat",
    top: "45%",
    left: "19%",
    map: "https://www.google.com/maps/dir/?api=1&destination=Bhavnagar+Port",
  },
  {
    name: "Dahej",
    direction: "West Coast • Gujarat",
    top: "49%",
    left: "20%",
    map: "https://www.google.com/maps/dir/?api=1&destination=Dahej+Port",
  },
  {
    name: "Mumbai",
    direction: "West Coast • Maharashtra",
    top: "54%",
    left: "25%",
    map: "https://www.google.com/maps/dir/?api=1&destination=Mumbai+Port",
  },
  {
    name: "Nhava Sheva",
    direction: "West Coast • Maharashtra",
    top: "57%",
    left: "25%",
    map: "https://www.google.com/maps/dir/?api=1&destination=JNPT+Port",
  },
  {
    name: "Mumbai High Field",
    direction: "Offshore • Maharashtra",
    top: "60%",
    left: "27%",
    map: "https://www.google.com/maps/dir/?api=1&destination=Mumbai+High+Field",
  },
  {
    name: "Tuticorin",
    direction: "South-West Coast • Kerala",
    top: "84%",
    left: "39%",
    map: "https://www.google.com/maps/dir/?api=1&destination=Cochin+Port",
  },
  {
    name: "Chennai",
    direction: "East Coast • Tamil Nadu",
    top: "72%",
    left: "43%",
    map: "https://www.google.com/maps/dir/?api=1&destination=Chennai+Port",
  },
  {
    name: "Kakinada",
    direction: "East Coast • Andhra Pradesh",
    top: "63%",
    left: "50%",
    map: "https://www.google.com/maps/dir/?api=1&destination=Kakinada+Port",
  },
  {
    name: "Vizag",
    direction: "East Coast • Andhra Pradesh",
    top: "57%",
    left: "52%",
    map: "https://www.google.com/maps/dir/?api=1&destination=Visakhapatnam+Port",
  },
  {
    name: "Kolkata",
    direction: "East Coast • West Bengal",
    top: "47%",
    left: "63%",
    map: "https://www.google.com/maps/dir/?api=1&destination=Kolkata+Port",
  },
];


export const IndiaPortsSection = () => {
  return (
    <section
      className="relative overflow-hidden bg-cover bg-center bg-no-repeat py-12 md:py-16"
      style={{
        backgroundImage: `url(${img})`,
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-[#041827]/88" />

      {/* Glow Effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 via-transparent to-cyan-400/5" />

      <div className="container relative z-10 mx-auto px-4">
        <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-12">

          {/* Left Content */}
          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-cyan-400">
              Port Coverage
            </p>

            <h2 className="mb-5 max-w-xl text-4xl font-bold leading-tight text-white md:text-5xl">
              Serving vessels across major Indian ports.
            </h2>

            <p className="mb-6 max-w-xl text-base leading-relaxed text-slate-300 md:text-lg">
              Inport Marine Supply provides fast and reliable marine supplies,
              provisions, bonded stores and ship chandling support across India’s
              key ports.
            </p>

            {/* Stats */}
            <div className="grid max-w-md grid-cols-2 gap-4">
              <div className="rounded-2xl border border-white/10 bg-white/10 p-5">
                <h3 className="text-3xl font-bold text-cyan-300">14+</h3>

                <p className="mt-1 text-sm text-slate-300">
                  Major Ports
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/10 p-5">
                <h3 className="text-3xl font-bold text-cyan-300">24/7</h3>

                <p className="mt-1 text-sm text-slate-300">
                  Response Desk
                </p>
              </div>
            </div>
          </div>

          {/* Map Card */}
          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#071827]/85 p-6 shadow-2xl backdrop-blur-xl md:p-8">

            {/* Glow */}
            <div className="absolute inset-0 bg-cyan-400/5 blur-3xl" />

            <div className="relative mx-auto max-w-md">
              <img
                src={indiaMap}
                alt="India ports coverage map"
                className="w-full opacity-95 drop-shadow-2xl"
              />

              {/* Port Dots */}
              {ports.map((port) => (
                <div
                  key={port.name}
                  className="group absolute z-20"
                  style={{ top: port.top, left: port.left }}
                >
                  {/* Ping */}
                  <span className="absolute inline-flex h-5 w-5 animate-ping rounded-full bg-cyan-400 opacity-75" />

                  {/* Dot */}
                  <span className="relative flex h-5 w-5 items-center justify-center rounded-full bg-cyan-400 shadow-lg shadow-cyan-400/40">
                    <Anchor className="h-3 w-3 text-[#062033]" />
                  </span>

                  {/* Hover Card */}
                  <div className="absolute left-7 top-[-18px] z-30 hidden w-44 rounded-xl bg-white px-3 py-2 text-xs font-semibold text-[#062033] shadow-lg group-hover:block">

                    <p>{port.name}</p>

                    <p className="mt-1 text-[10px] font-medium text-slate-500">
                      {port.direction}
                    </p>

                    <button
                      type="button"
                      onClick={() => window.open(port.map, "_blank")}
                      className="mt-2 w-full rounded-md bg-cyan-500 px-2 py-1.5 text-[10px] font-semibold text-white transition hover:bg-cyan-600"
                    >
                      View Direction
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom Text */}
            <p className="relative mt-5 text-center text-sm leading-relaxed text-slate-300">
              Coverage includes Mumbai, Nhava Sheva, Mumbai High Field, Tuticorin, Kakinada,
              Hazira, Bhavnagar, Dahej, Kandla, Mundra, Chennai, Vizag and Kolkata.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};