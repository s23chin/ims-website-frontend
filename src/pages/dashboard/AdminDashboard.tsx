import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { apiFetch } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import {
  Package,
  ShoppingBag,
  Clock,
  CheckCircle,
  IndianRupee,
  LogOut,
} from "lucide-react";
import { toast } from "sonner";

type Stats = {
  totalProducts: number;
  totalOrders: number;
  pendingOrders: number;
  deliveredOrders: number;
  totalRevenue: number;
};

type StatsResponse = {
  success: boolean;
  data: Stats;
};

const AdminDashboard = () => {
  const navigate = useNavigate();
  const { signOut } = useAuth();

  const [stats, setStats] = useState<Stats>({
    totalProducts: 0,
    totalOrders: 0,
    pendingOrders: 0,
    deliveredOrders: 0,
    totalRevenue: 0,
  });

  const [loading, setLoading] = useState(true);

  const fetchStats = async () => {
    try {
      const data = await apiFetch<StatsResponse>("/dashboard/admin/stats");
      setStats(data.data);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to fetch stats");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await signOut();
    navigate("/");
  };

  useEffect(() => {
    fetchStats();
  }, []);

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="container mx-auto px-4 pt-32 pb-10">
          Loading dashboard...
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <div className="container mx-auto px-4 pt-32 pb-10">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-4xl font-bold">Admin Dashboard</h1>
            <p className="mt-2 text-muted-foreground">
              Overview of your ecommerce system.
            </p>
          </div>

          <Button variant="outline" onClick={handleLogout}>
            <LogOut className="h-4 w-4" />
            Logout
          </Button>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          <StatCard title="Products" value={stats.totalProducts} icon={<Package className="h-5 w-5" />} />
          <StatCard title="Total Orders" value={stats.totalOrders} icon={<ShoppingBag className="h-5 w-5" />} />
          <StatCard title="Pending" value={stats.pendingOrders} icon={<Clock className="h-5 w-5" />} />
          <StatCard title="Delivered" value={stats.deliveredOrders} icon={<CheckCircle className="h-5 w-5" />} />
          <StatCard title="Revenue" value={`₹${stats.totalRevenue}`} icon={<IndianRupee className="h-5 w-5" />} />
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          <Link
            to="/admin/products"
            className="rounded-3xl border border-border/60 bg-card p-6 hover:border-primary transition"
          >
            <h2 className="text-2xl font-semibold">Manage Products</h2>
            <p className="mt-2 text-muted-foreground">
              Add products, update stock, and remove products.
            </p>
          </Link>

          <Link
            to="/admin/orders"
            className="rounded-3xl border border-border/60 bg-card p-6 hover:border-primary transition"
          >
            <h2 className="text-2xl font-semibold">Manage Orders</h2>
            <p className="mt-2 text-muted-foreground">
              View orders and update order status.
            </p>
          </Link>
        </div>
      </div>
    </>
  );
};

const StatCard = ({
  title,
  value,
  icon,
}: {
  title: string;
  value: number | string;
  icon: React.ReactNode;
}) => {
  return (
    <div className="rounded-3xl border border-border/60 bg-card p-5">
      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
        {icon}
      </div>
      <p className="mt-4 text-sm text-muted-foreground">{title}</p>
      <h3 className="mt-1 text-3xl font-bold">{value}</h3>
    </div>
  );
};

export default AdminDashboard;