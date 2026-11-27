import { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Anchor } from "lucide-react";

interface Props {
  title: string;
  subtitle: string;
  children: ReactNode;
  footer?: ReactNode;
}

export const AuthLayout = ({ title, subtitle, children, footer }: Props) => (
  <main className="relative min-h-screen overflow-hidden bg-background text-foreground font-sans">
    {/* Background flourishes */}
    <div className="absolute inset-0 bg-grid opacity-30" aria-hidden />
    <div
      className="absolute -top-40 -left-40 h-[500px] w-[500px] rounded-full blur-3xl opacity-30"
      style={{ background: "radial-gradient(circle, hsl(var(--primary) / 0.6), transparent 70%)" }}
      aria-hidden
    />
    <div
      className="absolute -bottom-40 -right-40 h-[500px] w-[500px] rounded-full blur-3xl opacity-25"
      style={{ background: "radial-gradient(circle, hsl(var(--primary-glow) / 0.6), transparent 70%)" }}
      aria-hidden
    />

    <div className="relative z-10 grid min-h-screen lg:grid-cols-2">
      {/* Brand panel */}
      <aside className="hidden lg:flex flex-col justify-between p-12 border-r border-border/50">
        <Link to="/" className="flex items-center gap-2 group">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-primary-glow text-primary-foreground shadow-[0_8px_30px_-10px_hsl(var(--primary)/0.6)]">
            <Anchor className="h-5 w-5" />
          </span>
          <div className="leading-tight">
            <p className="text-sm uppercase tracking-[0.2em] text-muted-foreground">Inport</p>
            <p className="font-display text-lg font-semibold">Marine Supply</p>
          </div>
        </Link>

        <div className="space-y-6 max-w-md">
          <h2 className="font-display text-4xl leading-tight">
            Marine Supply, <span className="text-gradient">Delivered On Time</span>.
          </h2>
          <p className="text-muted-foreground">
            One platform for ship chandler operations across Indian ports — provisions, bonded stores, frozen supplies and deck stores, all coordinated 24/7.
          </p>
          <div className="grid grid-cols-3 gap-4 pt-4">
            {[
              { v: "12+", l: "Ports" },
              { v: "24/7", l: "Response" },
              { v: "100%", l: "Quality" },
            ].map((s) => (
              <div key={s.l} className="glass rounded-xl p-3 text-center">
                <p className="font-display text-xl text-primary">{s.v}</p>
                <p className="text-xs text-muted-foreground">{s.l}</p>
              </div>
            ))}
          </div>
        </div>

        <p className="text-xs text-muted-foreground">© {new Date().getFullYear()} Inport Marine Supply</p>
      </aside>

      {/* Form panel */}
      <section className="flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-md">
          <Link to="/" className="lg:hidden flex items-center gap-2 mb-8">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-primary-glow text-primary-foreground">
              <Anchor className="h-4 w-4" />
            </span>
            <span className="font-display font-semibold">Inport Marine</span>
          </Link>

          <div className="space-y-2 mb-8">
            <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight">{title}</h1>
            <p className="text-muted-foreground">{subtitle}</p>
          </div>

          <div className="glass rounded-2xl p-6 sm:p-8 shadow-[0_30px_80px_-30px_hsl(var(--primary)/0.4)]">
            {children}
          </div>

          {footer && <div className="mt-6 text-center text-sm text-muted-foreground">{footer}</div>}
        </div>
      </section>
    </div>
  </main>
);