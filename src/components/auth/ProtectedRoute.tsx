import { ReactNode } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { AppRole, dashboardPathForRole, useAuth } from "@/hooks/useAuth";
import { Loader2 } from "lucide-react";

interface Props {
  children: ReactNode;
  allow?: AppRole[];
}

export const ProtectedRoute = ({ children, allow }: Props) => {
  const { user, primaryRole, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <Loader2 className="h-6 w-6 animate-spin text-primary" />
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/auth/login" state={{ from: location }} replace />;
  }

  if (allow && (!primaryRole || !allow.includes(primaryRole))) {
    return <Navigate to={dashboardPathForRole(primaryRole)} replace />;
  }

  return <>{children}</>;
};