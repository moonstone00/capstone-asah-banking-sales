// UnprotectedRoutes.jsx
import { useEffect, useState } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { ROUTES } from '../routes/ConstantRoute';
import { checkAuth } from '../api/fetchApi';

export function UnprotectedRoutes() {
  const [loading, setLoading] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);

  useEffect(() => {
    async function validate() {
      const result = await checkAuth();
      setAuthenticated(result);
      setLoading(false);
    }
    validate();
  }, []);

  if (loading) return null;

  if (authenticated) return <Navigate to={ROUTES.dashboard} replace />;

  return <Outlet />;
}
