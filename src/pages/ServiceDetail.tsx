import { Link, useLocation } from "react-router-dom";

import shipProvisionImg from "@/assets/provisionimage.png";
import frozenImg from "@/assets/innerfrozen.png";
import bondedImg from "@/assets/innerbonded1.png";
import cabinImg from "@/assets/innerdeck.png";
import stationeryImg from "@/assets/innerstat.png";
import cleaningImg from "@/assets/innerclean.png";

/* SAME TOP BANNER FOR ALL SERVICES */
import serviceBanner from "@/assets/servicebanner.png";

const serviceData: Record<string, any> = {
  "/services/provisions": {
    title: "Ship Provisions",
    image: shipProvisionImg,
    desc: "Fresh fruits, vegetables, dairy, meat, seafood and dry provisions supplied across major Indian ports.",
  },

  "/services/frozen-supplies": {
    title: "Frozen Supplies",
    image: frozenImg,
    desc: "Cold-chain frozen meats, seafood and ready meals delivered with quality assurance.",
  },

  "/services/bonded-stores": {
    title: "Bonded Stores",
    image: bondedImg,
    desc: "Tobacco, spirits and beverages supplied with proper bonded documentation.",
  },

  "/services/cabin-deck-stores": {
    title: "Cabin & Deck Stores",
    image: cabinImg,
    desc: "Ropes, bedding, safety gear, tools and essential vessel consumables.",
  },

  "/services/stationery": {
    title: "Stationery",
    image: stationeryImg,
    desc: "Bridge stationery, charts, office essentials and marine documentation supplies.",
  },

  "/services/cleaning-equipment": {
    title: "Cleaning Equipment",
    image: cleaningImg,
    desc: "Industrial detergents, sanitation chemicals and marine cleaning supplies.",
  },
};

const featureCards = [
  {
    title: "Fast Delivery",
    desc: "Timely dispatch and port coordination support.",
  },
  {
    title: "Quality Products",
    desc: "Trusted sourcing with marine-grade quality checks.",
  },
  {
    title: "Pan India Ports",
    desc: "Service coverage across major Indian ports.",
  },
  {
    title: "24/7 Support",
    desc: "Quick response from request to delivery.",
  },
];

export const ServiceDetail = () => {
  const { pathname } = useLocation();

  const service = serviceData[pathname];

  if (!service) return null;

  return (
    <main className="min-h-screen bg-background text-foreground">

      {/* HERO SECTION */}
      <section
        className="relative overflow-hidden bg-cover bg-center bg-no-repeat py-28 text-white"
        style={{
          backgroundImage: `url(${serviceBanner})`,
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/10 via-black/10 to-black/10" />

        {/* Content */}
        <div className="container relative z-10 mx-auto px-4">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">
            Services
          </p>

          <h1 className="mt-4 font-display text-5xl font-bold md:text-7xl">
            {service.title}
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/85">
            {service.desc}
          </p>
        </div>
      </section>

      {/* CONTENT SECTION */}
      <section className="container mx-auto grid gap-10 px-4 py-16 lg:grid-cols-2">

        {/* LEFT IMAGE */}
        <div>
          <img
            src={service.image}
            alt={service.title}
            className="h-full w-full rounded-3xl object-cover shadow-2xl"
          />
        </div>

        {/* RIGHT CONTENT */}
        <div className="flex flex-col justify-center">

          <h2 className="font-display text-3xl font-bold">
            Reliable marine supply solutions
          </h2>

          <p className="mt-5 leading-relaxed text-muted-foreground">
            We provide fast sourcing, quality assurance and reliable delivery
            support for vessels across major Indian ports with professional
            coordination and timely dispatch.
          </p>

          {/* FEATURE CARDS */}
          <div className="mt-8 grid gap-4 sm:grid-cols-2">

            {featureCards.map((card) => (
              <div
                key={card.title}
                className="rounded-2xl border border-white/10 bg-[#031522] p-5 shadow-xl transition duration-300 hover:-translate-y-1 hover:border-cyan-400/40"
              >
                <h3 className="text-lg font-semibold text-white">
                  {card.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-white/80">
                  {card.desc}
                </p>
              </div>
            ))}

          </div>

          {/* BUTTON */}
          <Link
            to="/#contact"
            className="mt-8 inline-block w-fit rounded-md bg-red-600 px-7 py-4 font-semibold text-white transition hover:bg-red-700"
          >
            Request Supply
          </Link>

        </div>
      </section>
    </main>
  );
};