import { useEffect, useState } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { ROUTES } from "../routes/ConstantRoute";
import { checkAuth } from "../api/fetchApi";

export function ProtectedRoutes() {
  const [loading, setLoading] = useState(true);
  const [authenticated, setAuthenticated] = useState(null);

  useEffect(() => {
    let mounted = true;

    async function validate() {
      const result = await checkAuth();

      if (mounted) setAuthenticated(result);
      if (mounted) setLoading(false);
    }

    validate();
    return () => (mounted = false);
  }, []);

  if (loading) return null;

  if (!authenticated) return <Navigate to={ROUTES.auth.login} replace />;

  return <Outlet />;
}
