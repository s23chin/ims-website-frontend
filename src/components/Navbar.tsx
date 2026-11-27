import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import logo from "../assets/finallogo.png";

const links = [
  { label: "About", href: "/#about" },
  { label: "Services", href: "/#services" },
  { label: "Ports", href: "/#ports" },
  { label: "Why Us", href: "/#why" },
  { label: "Contact", href: "/#contact" },
];

export const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed left-0 top-0 z-50 w-full">
      <nav className="border-b border-white/10 bg-[#0b3c5d]/90 shadow-lg backdrop-blur-xl">

        <div className="flex h-16 w-full items-center px-6 md:px-12">

          {/* Logo + Refresh Home */}
          <a href="/" className="flex items-center gap-3">

            <img
              src={logo}
              alt="Logo"
              className="h-11 w-11 rounded-xl border border-white/20 bg-white/95 p-1 object-cover shadow-lg"
            />

            <span className="text-lg font-semibold tracking-wide text-white">
              Inport Marine Supply LLP
            </span>

          </a>

          {/* Desktop Links */}
          <div className="ml-auto hidden items-center gap-8 md:flex">

            {links.map((l) => (
              <Link
                key={l.href}
                to={l.href}
                className={
                  l.label === "Contact"
                    ? "rounded-lg bg-cyan-500 px-5 py-2 text-sm font-semibold text-white transition duration-300 hover:bg-cyan-600 hover:shadow-lg"
                    : "text-sm text-gray-300 transition duration-300 hover:text-white"
                }
              >
                {l.label}
              </Link>
            ))}

          </div>

          {/* Mobile Menu Button */}
          <button
            className="ml-auto text-white md:hidden"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X size={28} /> : <Menu size={28} />}
          </button>

        </div>
      </nav>

      {/* Mobile Menu */}
      {open && (
        <div className="bg-[#0b3c5d]/95 px-6 py-5 text-white shadow-2xl backdrop-blur-lg md:hidden">

          <div className="flex flex-col gap-4">

            {links.map((l) => (
              <Link
                key={l.href}
                to={l.href}
                onClick={() => setOpen(false)}
                className={
                  l.label === "Contact"
                    ? "rounded-lg bg-cyan-500 px-4 py-3 text-center font-semibold text-white transition hover:bg-cyan-600"
                    : "rounded-lg px-2 py-2 text-gray-200 transition hover:bg-white/10 hover:text-white"
                }
              >
                {l.label}
              </Link>
            ))}

          </div>
        </div>
      )}
    </header>
  );
};