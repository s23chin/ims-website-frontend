import { createContext, useContext, useEffect, useState, ReactNode } from "react";

export type AppRole = "super_admin" | "admin" | "user";

interface AuthUser {
  id: number;
  name: string;
  email: string;
  role: string;
}

interface AuthContextValue {
  session: { token: string } | null;
  user: AuthUser | null;
  roles: AppRole[];
  primaryRole: AppRole | null;
  loading: boolean;
  signOut: () => Promise<void>;
  signIn: (token: string, user: AuthUser) => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const ROLE_PRIORITY: AppRole[] = ["super_admin", "admin", "user"];

const normalizeRole = (role?: string): AppRole | null => {
  if (!role) return null;

  const value = role.toLowerCase();

  if (value === "super_admin") return "super_admin";
  if (value === "admin") return "admin";
  if (value === "user") return "user";

  return null;
};

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [session, setSession] = useState<{ token: string } | null>(null);
  const [user, setUser] = useState<AuthUser | null>(null);
  const [roles, setRoles] = useState<AppRole[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const storedUser = localStorage.getItem("user");

    if (token && storedUser) {
      try {
        const parsedUser: AuthUser = JSON.parse(storedUser);
        setSession({ token });
        setUser(parsedUser);

        const normalizedRole = normalizeRole(parsedUser.role);
        setRoles(normalizedRole ? [normalizedRole] : []);
      } catch (error) {
        console.error("Failed to parse stored user", error);
        localStorage.removeItem("token");
        localStorage.removeItem("user");
      }
    }

    setLoading(false);
  }, []);

  const signIn = (token: string, userData: AuthUser) => {
    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(userData));

    setSession({ token });
    setUser(userData);

    const normalizedRole = normalizeRole(userData.role);
    setRoles(normalizedRole ? [normalizedRole] : []);
  };

  const signOut = async () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setSession(null);
    setUser(null);
    setRoles([]);
  };

  const primaryRole = ROLE_PRIORITY.find((r) => roles.includes(r)) ?? null;

  return (
    <AuthContext.Provider
      value={{
        session,
        user,
        roles,
        primaryRole,
        loading,
        signOut,
        signIn,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
};

export const dashboardPathForRole = (role: AppRole | null): string => {
  switch (role) {
    case "super_admin":
      return "/dashboard/super-admin";
    case "admin":
      return "/dashboard/admin";
    case "user":
      return "/dashboard/user";
    default:
      return "/auth/login";
  }
};