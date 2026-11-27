import { ExternalLink, MapPin } from "lucide-react";
import portsBg from "@/assets/mapimage.png";

type PortItem = {
  name: string;
  code: string;
  status: "Active" | "On Request";
  mapUrl: string;
};

const leftRegions: { region: string; ports: PortItem[] }[] = [
  {
    region: "Maharashtra",
    ports: [
      {
        name: "Mumbai Port",
        code: "BOM",
        status: "Active",
        mapUrl:
          "https://www.google.com/maps/search/?api=1&query=Mumbai+Port",
      },
      {
        name: "Nhava Sheva",
        code: "NSA",
        status: "Active",
        mapUrl:
          "https://www.google.com/maps/search/?api=1&query=Nhava+Sheva+Port",
      },
      {
        name: "Mumbai High Field",
        code: "MHF",
        status: "Active",
        mapUrl:
          "https://www.google.com/maps/search/?api=1&query=Mumbai+High+Field",
      },
    ],
  },
  {
    region: "Kolkata",
    ports: [
      {
        name: "Kolkata Port",
        code: "CCU",
        status: "On Request",
        mapUrl:
          "https://www.google.com/maps/search/?api=1&query=Kolkata+Port",
      },
    ],
  },
  {
    region: "Tamil Nadu",
    ports: [
      {
        name: "Tuticorin Port",
        code: "TUT",
        status: "On Request",
        mapUrl:
          "https://www.google.com/maps/search/?api=1&query=Tuticorin+Port",
      },
      {
        name: "Chennai Port",
        code: "MAA",
        status: "On Request",
        mapUrl:
          "https://www.google.com/maps/search/?api=1&query=Chennai+Port",
      },
    ],
  },
];

const rightRegions: { region: string; ports: PortItem[] }[] = [
  {
    region: "Gujarat",
    ports: [
      {
        name: "Mundra Port",
        code: "MUN",
        status: "Active",
        mapUrl:
          "https://www.google.com/maps/search/?api=1&query=Mundra+Port",
      },
      {
        name: "Hazira Port",
        code: "HAZ",
        status: "On Request",
        mapUrl:
          "https://www.google.com/maps/search/?api=1&query=Hazira+Port",
      },
      {
        name: "Kandla Port",
        code: "KDL",
        status: "Active",
        mapUrl:
          "https://www.google.com/maps/search/?api=1&query=Kandla+Port",
      },
      {
        name: "Bhavnagar Port",
        code: "BHV",
        status: "On Request",
        mapUrl:
          "https://www.google.com/maps/search/?api=1&query=Bhavnagar+Port",
      },
      {
        name: "Dahej Port",
        code: "DAH",
        status: "On Request",
        mapUrl:
          "https://www.google.com/maps/search/?api=1&query=Dahej+Port",
      },
    ],
  },
  {
    region: "Andhra Pradesh",
    ports: [
      {
        name: "Kakinada Port",
        code: "KKD",
        status: "Active",
        mapUrl:
          "https://www.google.com/maps/search/?api=1&query=Kakinada+Port",
      },
      {
        name: "Vizag Port",
        code: "VTZ",
        status: "On Request",
        mapUrl:
          "https://www.google.com/maps/search/?api=1&query=Visakhapatnam+Port",
      },
    ],
  },
];

const RegionCard = ({
  region,
  ports,
}: {
  region: string;
  ports: PortItem[];
}) => {
  return (
    <div className="h-fit rounded-3xl border border-white/10 bg-[#071827]/80 p-6 shadow-2xl backdrop-blur-md">
      <div className="flex items-center justify-between">
        <h3 className="font-display text-2xl font-bold text-white">
          {region}
        </h3>

        <span className="text-xs uppercase tracking-widest text-slate-400">
          {ports.length} {ports.length === 1 ? "Port" : "Ports"}
        </span>
      </div>

      <div className="mt-5 divide-y divide-white/10">
        {ports.map((p) => (
          <div
            key={p.code}
            className="group flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-cyan-400/20 bg-cyan-400/10 text-cyan-300 transition-colors group-hover:bg-cyan-400/20">
                <MapPin className="h-4 w-4" />
              </div>

              <div>
                <div className="font-medium text-white">{p.name}</div>

                <div className="text-xs tracking-wider text-slate-400">
                  {p.code}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 sm:justify-end">
              <StatusBadge status={p.status} />

              <a
                href={p.mapUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 rounded-full border border-cyan-400/40 px-3 py-1 text-xs font-medium text-cyan-300 transition hover:bg-cyan-400 hover:text-slate-950"
              >
                Directions
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export const Ports = () => {
  return (
    <section
      id="ports"
      className="relative overflow-hidden bg-cover bg-center bg-no-repeat py-8 md:py-10"
      style={{
        backgroundImage: `url(${portsBg})`,
      }}
    >
      <div className="absolute inset-0 bg-[#031827]/30" />

      <div className="container relative z-10 mx-auto px-4">
        <div className="max-w-2xl">
          <div className="text-xs font-semibold uppercase tracking-[0.25em] text-cyan-400">
            Coverage
          </div>

          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white md:text-4xl">
            Ports we <span className="text-cyan-300">operate at.</span>
          </h2>

          <p className="mt-4 text-base text-slate-300">
            Active hubs in Maharashtra and Gujarat, with on-request supply
            across the Indian coastline.
          </p>
        </div>

        <div className="mt-10 grid items-start gap-5 lg:grid-cols-2">
          <div className="flex flex-col gap-1">
            {leftRegions.map((r) => (
              <RegionCard key={r.region} region={r.region} ports={r.ports} />
            ))}
          </div>

          <div className="flex flex-col gap-1">
            {rightRegions.map((r) => (
              <RegionCard key={r.region} region={r.region} ports={r.ports} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const StatusBadge = ({
  status,
}: {
  status: "Active" | "On Request";
}) => {
  const isActive = status === "Active";

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium ${
        isActive
          ? "border-emerald-400/30 bg-emerald-400/10 text-emerald-300"
          : "border-yellow-400/30 bg-yellow-400/10 text-yellow-300"
      }`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          isActive ? "bg-emerald-400 animate-pulse" : "bg-yellow-300"
        }`}
      />

      {status}
    </span>
  );
};