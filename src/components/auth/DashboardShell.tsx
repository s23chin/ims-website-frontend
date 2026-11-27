import { ReactNode } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Anchor, LogOut, Home } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth, AppRole } from "@/hooks/useAuth";

const ROLE_LABEL: Record<AppRole, string> = {
  super_admin: "Super Admin",
  admin: "Admin",
  user: "User",
};

interface Props {
  title: string;
  description: string;
  accent: AppRole;
  children: ReactNode;
}

export const DashboardShell = ({ title, description, accent, children }: Props) => {
  const { user, primaryRole, signOut } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await signOut();
    navigate("/", { replace: true });
  };

  return (
    <main className="relative min-h-screen bg-background text-foreground">
      <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none" aria-hidden />
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 h-[400px] w-[800px] blur-3xl opacity-25 pointer-events-none"
        style={{ background: "radial-gradient(ellipse, hsl(var(--primary) / 0.5), transparent 70%)" }}
        aria-hidden
      />

      <header className="relative z-10 border-b border-border/50 backdrop-blur-md bg-background/60">
        <div className="container mx-auto px-6 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-primary-glow text-primary-foreground">
              <Anchor className="h-4 w-4" />
            </span>
            <span className="font-display font-semibold">Inport Marine</span>
          </Link>

          <div className="flex items-center gap-3">
            <span className="hidden sm:inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-border/60 bg-secondary/40 text-xs">
              <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
              {primaryRole ? ROLE_LABEL[primaryRole] : "Member"}
            </span>
            <Button variant="glass" size="sm" asChild>
              <Link to="/"><Home className="h-4 w-4" /> Site</Link>
            </Button>
            <Button variant="ghost" size="sm" onClick={handleSignOut}>
              <LogOut className="h-4 w-4" /> Sign out
            </Button>
          </div>
        </div>
      </header>

      <section className="relative z-10 container mx-auto px-6 py-10">
        <div className="mb-10">
          <p className="text-sm text-muted-foreground uppercase tracking-[0.2em] mb-2">{ROLE_LABEL[accent]} Dashboard</p>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight">{title}</h1>
          <p className="text-muted-foreground mt-2 max-w-2xl">{description}</p>
          {user?.email && (
            <p className="text-xs text-muted-foreground mt-3">Signed in as <span className="text-foreground">{user.email}</span></p>
          )}
        </div>
        {children}
      </section>
    </main>
  );
};

interface StatProps { label: string; value: string; hint?: string }
export const StatCard = ({ label, value, hint }: StatProps) => (
  <div className="glass rounded-2xl p-6 hover:border-primary/40 transition-colors">
    <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">{label}</p>
    <p className="font-display text-3xl mt-2 text-gradient">{value}</p>
    {hint && <p className="text-xs text-muted-foreground mt-1">{hint}</p>}
  </div>
);