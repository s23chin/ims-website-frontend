import { DashboardShell, StatCard } from "@/components/auth/DashboardShell";
import { Button } from "@/components/ui/button";
import { Anchor, FileText, MessageCircle, Ship } from "lucide-react";

const UserDashboard = () => (
  <DashboardShell
    accent="user"
    title="Your supply requests"
    description="Track active orders, raise new requirements and chat with the Inport ops team."
  >
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
      <StatCard label="Open Requests" value="2" hint="Awaiting confirmation" />
      <StatCard label="In Transit" value="1" hint="ETA tomorrow 09:00" />
      <StatCard label="Delivered" value="14" hint="Last 90 days" />
      <StatCard label="Avg. Response" value="< 30m" hint="Across all ports" />
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="glass rounded-2xl p-6 lg:col-span-2">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display text-xl">Recent vessels</h2>
          <Button variant="glass" size="sm"><Ship className="h-4 w-4" /> New request</Button>
        </div>
        <ul className="divide-y divide-border/50">
          {[
            { vessel: "MV Coral Sea", port: "JNPT", status: "Provisions loading" },
            { vessel: "MT Indus Pride", port: "Mundra", status: "Bonded stores cleared" },
            { vessel: "MV Konkan Star", port: "Hazira", status: "Awaiting ETA" },
          ].map((r) => (
            <li key={r.vessel} className="py-4 flex items-center justify-between">
              <div>
                <p className="font-medium">{r.vessel}</p>
                <p className="text-sm text-muted-foreground">{r.port}</p>
              </div>
              <span className="text-xs px-3 py-1 rounded-full border border-primary/40 text-primary bg-primary/10">{r.status}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="space-y-6">
        <div className="glass rounded-2xl p-6">
          <h3 className="font-display text-lg mb-2 flex items-center gap-2"><FileText className="h-4 w-4 text-primary" /> Quick actions</h3>
          <div className="space-y-3 mt-4">
            <Button variant="hero" className="w-full"><Anchor className="h-4 w-4" /> New supply request</Button>
            <Button variant="whatsapp" className="w-full"><MessageCircle className="h-4 w-4" /> WhatsApp Ops</Button>
          </div>
        </div>
        <div className="glass rounded-2xl p-6">
          <h3 className="font-display text-lg mb-2">Need help?</h3>
          <p className="text-sm text-muted-foreground">Our 24/7 desk responds in under 30 minutes for vessels at any Indian port.</p>
        </div>
      </div>
    </div>
  </DashboardShell>
);

export default UserDashboard;