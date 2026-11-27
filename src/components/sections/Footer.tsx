import { Anchor } from "lucide-react";
import { Link } from "react-router-dom";

export const Footer = () => {
  return (
    <footer className="relative border-t border-border/60 bg-secondary/20 backdrop-blur">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-10">
          <div>
            <a href="#" className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-primary-glow text-primary-foreground">
                <Anchor className="h-4 w-4" strokeWidth={2.5} />
              </span>
              <div className="leading-tight">
                <div className="font-display font-bold tracking-tight">Inport Marine</div>
                <div className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Supply Co.</div>
              </div>
            </a>

            <div className="mt-5 text-sm text-muted-foreground max-w-xs leading-relaxed">
              <p>Plot No. 50, Gokuldham Society CHSL,</p>
              <p>Shop No.2, Sector-02, Ulwe, Navi Mumbai,</p>
              <p>Tal : Panvel, Dist : Raigad,</p>
              <p>Maharashtra - 410206</p>
            </div>
          </div>

          <div>
            <div className="text-xs uppercase tracking-[0.2em] text-foreground font-semibold">Company</div>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              <li><a href="#about" className="hover:text-primary transition-colors">About</a></li>
              <li><a href="#services" className="hover:text-primary transition-colors">Services</a></li>
              <li><a href="#ports" className="hover:text-primary transition-colors">Ports</a></li>
              <li><a href="#contact" className="hover:text-primary transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <div className="text-xs uppercase tracking-[0.2em] text-foreground font-semibold">Operations</div>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              <li>24/7 Response Desk</li>
              <li>inport@zohomail.in</li>
              <li>+91 9137292573</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-border/60 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Inport Marine Supply. All rights reserved.
          </p>

          <div className="flex items-center gap-4">
            <p className="text-xs text-muted-foreground">
              Built for vessels at berth.
            </p>

           <Link
  to="/admin/login"
  className="rounded-full border border-primary/40 px-4 py-2 text-xs font-semibold text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
>
  Admin Portal
</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};