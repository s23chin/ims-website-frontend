import { Link } from "react-router-dom";
import bannerVideo from "@/assets/bannerr.mp4";

export const Hero = () => {
  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-black">
      
      {/* Background Video */}
      <video
        className="absolute inset-0 h-full w-full object-cover brightness-110 contrast-110 saturate-150"
        src={bannerVideo}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/25" />

      {/* Shine Effect */}
      <div className="absolute inset-0 bg-[linear-gradient(120deg,transparent_20%,rgba(255,255,255,0.10)_40%,transparent_60%)] animate-pulse" />

      {/* Glow Effects */}
      <div className="absolute -left-20 top-20 h-72 w-72 rounded-full bg-cyan-400/20 blur-3xl" />
      <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-blue-500/20 blur-3xl" />

      {/* Content */}
      <div className="relative z-10 flex min-h-screen items-center pt-24 pb-10">
        <div className="container mx-auto px-5 sm:px-8">
          
          <div className="max-w-3xl text-white">

            {/* Badge */}
            <p className="mb-5 inline-flex items-center rounded-full border border-white/25 bg-white/10 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.28em] backdrop-blur-md sm:text-xs md:text-sm">
              Trusted Ship Chandler
            </p>

            {/* Heading */}
            <h1 className="font-display text-4xl font-bold leading-[0.95] sm:text-5xl md:text-6xl lg:text-7xl">
              
              <span className="block">Inport Marine</span>

              <span className="block mt-1">Supply The</span>

              <span className="mt-4 inline-block rounded-xl bg-red-600 px-5 py-2 text-white shadow-[0_0_40px_rgba(220,38,38,0.7)]">
                Easy Way
              </span>
            </h1>

            {/* Paragraph */}
            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/90 sm:text-lg md:text-xl">
              From major Indian ports to your vessel, we deliver ship
              provisions, bonded stores and marine supplies with speed,
              trust and precision.
            </p>

            {/* Buttons */}
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">

              <Link
                to="/#services"
                className="rounded-md bg-red-600 px-7 py-4 text-center font-semibold text-white shadow-[0_0_30px_rgba(220,38,38,0.5)] transition duration-300 hover:-translate-y-1 hover:bg-red-700"
              >
                Explore Products
              </Link>

              <a
                href="#contact"
                className="rounded-md border border-white/70 bg-white/5 px-7 py-4 text-center font-semibold text-white transition duration-300 hover:-translate-y-1 hover:bg-white hover:text-slate-900"
              >
                Contact Us
              </a>

            </div>

            {/* Stats */}
            <div className="mt-10 grid max-w-lg grid-cols-3 gap-3 border-t border-white/20 pt-6 text-white sm:gap-4">

              <div className="rounded-xl bg-white/5 p-3 sm:p-4">
                <h3 className="text-xl font-bold sm:text-2xl">24/7</h3>
                <p className="text-xs text-white/70 sm:text-sm">Support</p>
              </div>

              <div className="rounded-xl bg-white/5 p-3 sm:p-4">
                <h3 className="text-xl font-bold sm:text-2xl">8+</h3>
                <p className="text-xs text-white/70 sm:text-sm">Major Ports</p>
              </div>

              <div className="rounded-xl bg-white/5 p-3 sm:p-4">
                <h3 className="text-xl font-bold sm:text-2xl">Fast</h3>
                <p className="text-xs text-white/70 sm:text-sm">Delivery</p>
              </div>

            </div>

          </div>
        </div>
      </div>
    </section>
  );
};