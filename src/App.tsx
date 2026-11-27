import { useEffect, useState } from "react";
import {
  BrowserRouter,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";

import AnalyticsTracker from "./components/AnalyticsTracker";

import Index from "./pages/Index";
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
import ProtectedRoute from "./components/ProtectedRoute";

import { ServiceDetail } from "@/pages/ServiceDetail";

import ScrollToHash from "@/components/ScrollToHash";
import { Toaster as Sonner } from "@/components/ui/sonner";

import { Loader } from "@/components/Loader";

const ScrollToTop = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  }, [pathname, hash]);

  return null;
};

const AppRoutes = () => {
  return (
    <>
      <AnalyticsTracker />
      <ScrollToTop />
      <ScrollToHash />

      <Routes>
        <Route path="/" element={<Index />} />

        <Route path="/services/provisions" element={<ServiceDetail />} />
        <Route path="/services/frozen-supplies" element={<ServiceDetail />} />
        <Route path="/services/bonded-stores" element={<ServiceDetail />} />
        <Route path="/services/cabin-deck-stores" element={<ServiceDetail />} />
        <Route path="/services/stationery" element={<ServiceDetail />} />
        <Route path="/services/cleaning-equipment" element={<ServiceDetail />} />

        <Route path="/admin/login" element={<AdminLogin />} />

        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
      </Routes>
    </>
  );
};

const App = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 4000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <Sonner />

      {loading ? (
        <Loader />
      ) : (
        <BrowserRouter>
          <AppRoutes />
        </BrowserRouter>
      )}
    </>
  );
};

export default App;