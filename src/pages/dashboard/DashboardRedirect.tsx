import { Navigate } from "react-router-dom";
import { Loader2 } from "lucide-react";
import { dashboardPathForRole, useAuth } from "@/hooks/useAuth";

const DashboardRedirect = () => {
  const { user, primaryRole, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <Loader2 className="h-6 w-6 animate-spin text-primary" />
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/auth/login" replace />;
  }

  // 🔥 IMPORTANT: block normal users
  if (primaryRole !== "admin" && primaryRole !== "super_admin") {
    return <Navigate to="/" replace />;
  }

  return <Navigate to={dashboardPathForRole(primaryRole)} replace />;
};

export default DashboardRedirect;