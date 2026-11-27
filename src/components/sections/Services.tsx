import { Link } from "react-router-dom";
import {Apple,Snowflake,Wine,Sofa,FileText,SprayCan,} from "lucide-react";
import shipProvisionImg from "@/assets/provisionimage.png";
import frozenImg from "@/assets/frozenimage.png";
import bondedImg from "@/assets/bondedimage.png";
import cabinDeckBanner from "@/assets/storeimage.png";
import stationeryImg from "@/assets/statimage.png";
import cleaningImg from "@/assets/cleanimage.png";


const services = [
  {
    icon: Apple,
    title: "Ship Provisions",
    link: "/services/provisions",
    image: shipProvisionImg,
    desc: "Fresh fruits, vegetables, dairy, and dry goods sourced daily.",
  },
  {
    icon: Snowflake,
    title: "Frozen Supplies",
    link: "/services/frozen-supplies",
    image: frozenImg,
    desc: "Cold-chain frozen meats, seafood and ready meals.",
  },
  {
    icon: Wine,
    title: "Bonded Stores",
    link: "/services/bonded-stores",
    image: bondedImg,
    desc: "Tobacco, spirits and beverages with full documentation.",
  },
  {
    icon: Sofa,
    title: "Cabin & Deck Stores",
    link: "/services/cabin-deck-stores",
    image: cabinDeckBanner,
    desc: "Bedding, ropes, tools and vessel consumables.",
  },
  {
    icon: FileText,
    title: "Stationery",
    link: "/services/stationery",
    image: stationeryImg,
    desc: "Bridge stationery, charts and office essentials.",
  },
  {
    icon: SprayCan,
    title: "Cleaning Equipment",
    link: "/services/cleaning-equipment",
    image: cleaningImg,
    desc: "Industrial detergents and sanitation supplies.",
  },
];

export const Services = () => {
  return (
    <section id="services" className="relative pt-6 pb-3 md:pt-8 md:pb-4">
      <div className="container mx-auto px-4">
        <div className="max-w-xl">
          <div className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">
            What we supply
          </div>

          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight md:text-3xl">
            Everything your vessel needs,{" "}
            <span className="text-gradient">in one shipment.</span>
          </h2>

          <p className="mt-2 text-sm text-muted-foreground">
            Six core categories covering 200+ SKUs.
          </p>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <Link
              key={s.title}
              to={s.link}
              className="card-elevated group block overflow-hidden rounded-2xl transition duration-300 hover:-translate-y-1 hover:border-primary"
            >
              <div className="relative overflow-hidden">
                <img
                  src={s.image}
                  alt={s.title}
                  className="h-36 w-full object-cover transition duration-500 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent" />

                <div className="absolute left-4 top-4 flex h-9 w-9 items-center justify-center rounded-lg border border-cyan-400/30 bg-[#041827]/80 text-cyan-300 backdrop-blur-md">
                  <s.icon className="h-4 w-4" />
                </div>
              </div>

              <div className="p-4">
                <h3 className="font-display text-lg font-semibold">
                  {s.title}
                </h3>

                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                  {s.desc}
                </p>

                <p className="mt-3 text-sm font-medium text-primary">
                  View details →
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};