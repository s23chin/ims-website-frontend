import { useEffect, useState } from "react";
import { DashboardShell, StatCard } from "@/components/auth/DashboardShell";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { AppRole, useAuth } from "@/hooks/useAuth";
import { Loader2, Shield, ShieldCheck, User as UserIcon } from "lucide-react";

interface ProfileRow {
  id: string;
  full_name: string | null;
  company: string | null;
  email: string | null;
  created_at: string;
}
interface RoleRow { user_id: string; role: AppRole }

const ROLE_OPTIONS: { value: AppRole; label: string; icon: typeof Shield }[] = [
  { value: "user", label: "User", icon: UserIcon },
  { value: "admin", label: "Admin", icon: Shield },
  { value: "super_admin", label: "Super Admin", icon: ShieldCheck },
];

const SuperAdminDashboard = () => {
  const { toast } = useToast();
  const { user: me } = useAuth();
  const [profiles, setProfiles] = useState<ProfileRow[]>([]);
  const [roles, setRoles] = useState<RoleRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [savingId, setSavingId] = useState<string | null>(null);

  const load = async () => {
    setLoading(true);
    const [{ data: p, error: pe }, { data: r, error: re }] = await Promise.all([
      supabase.from("profiles").select("id, full_name, company, email, created_at").order("created_at", { ascending: false }),
      supabase.from("user_roles").select("user_id, role"),
    ]);
    if (pe || re) {
      toast({ title: "Failed to load", description: pe?.message ?? re?.message, variant: "destructive" });
    }
    setProfiles((p ?? []) as ProfileRow[]);
    setRoles((r ?? []) as RoleRow[]);
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const roleFor = (uid: string): AppRole => {
    const userRoles = roles.filter((x) => x.user_id === uid).map((x) => x.role);
    if (userRoles.includes("super_admin")) return "super_admin";
    if (userRoles.includes("admin")) return "admin";
    return "user";
  };

  const setRole = async (uid: string, newRole: AppRole) => {
    if (uid === me?.id && newRole !== "super_admin") {
      toast({ title: "Action blocked", description: "You can't downgrade your own super admin role.", variant: "destructive" });
      return;
    }
    setSavingId(uid);
    const { error: delErr } = await supabase.from("user_roles").delete().eq("user_id", uid);
    if (delErr) {
      setSavingId(null);
      toast({ title: "Update failed", description: delErr.message, variant: "destructive" });
      return;
    }
    const { error: insErr } = await supabase.from("user_roles").insert({ user_id: uid, role: newRole });
    setSavingId(null);
    if (insErr) {
      toast({ title: "Update failed", description: insErr.message, variant: "destructive" });
      return;
    }
    toast({ title: "Role updated", description: `Set to ${newRole.replace("_", " ")}` });
    load();
  };

  const counts = {
    total: profiles.length,
    admins: profiles.filter((p) => roleFor(p.id) === "admin").length,
    supers: profiles.filter((p) => roleFor(p.id) === "super_admin").length,
    users: profiles.filter((p) => roleFor(p.id) === "user").length,
  };

  return (
    <DashboardShell
      accent="super_admin"
      title="Network control"
      description="Manage every member, role and permission across the Inport Marine platform."
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        <StatCard label="Total Members" value={String(counts.total)} />
        <StatCard label="Super Admins" value={String(counts.supers)} hint="Full control" />
        <StatCard label="Admins" value={String(counts.admins)} hint="Operations" />
        <StatCard label="Users" value={String(counts.users)} hint="Customers" />
      </div>

      <div className="glass rounded-2xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display text-xl">Members</h2>
          <Button variant="glass" size="sm" onClick={load} disabled={loading}>
            {loading && <Loader2 className="h-4 w-4 animate-spin" />} Refresh
          </Button>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-16"><Loader2 className="h-6 w-6 animate-spin text-primary" /></div>
        ) : profiles.length === 0 ? (
          <p className="text-sm text-muted-foreground py-8 text-center">No members yet.</p>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead className="hidden md:table-cell">Email</TableHead>
                <TableHead className="hidden lg:table-cell">Company</TableHead>
                <TableHead>Role</TableHead>
                <TableHead className="text-right">Change role</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {profiles.map((p) => {
                const current = roleFor(p.id);
                return (
                  <TableRow key={p.id}>
                    <TableCell className="font-medium">
                      {p.full_name ?? "—"}
                      {p.id === me?.id && <span className="ml-2 text-xs text-primary">(you)</span>}
                    </TableCell>
                    <TableCell className="hidden md:table-cell text-muted-foreground">{p.email ?? "—"}</TableCell>
                    <TableCell className="hidden lg:table-cell text-muted-foreground">{p.company ?? "—"}</TableCell>
                    <TableCell>
                      <span className="text-xs px-2.5 py-1 rounded-full border border-primary/40 bg-primary/10 text-primary capitalize">
                        {current.replace("_", " ")}
                      </span>
                    </TableCell>
                    <TableCell>
                      <div className="flex justify-end gap-2 flex-wrap">
                        {ROLE_OPTIONS.map((opt) => {
                          const Icon = opt.icon;
                          const active = current === opt.value;
                          return (
                            <Button
                              key={opt.value}
                              variant={active ? "hero" : "glass"}
                              size="sm"
                              disabled={active || savingId === p.id}
                              onClick={() => setRole(p.id, opt.value)}
                            >
                              <Icon className="h-3.5 w-3.5" /> {opt.label}
                            </Button>
                          );
                        })}
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        )}
      </div>
    </DashboardShell>
  );
};

export default SuperAdminDashboard;