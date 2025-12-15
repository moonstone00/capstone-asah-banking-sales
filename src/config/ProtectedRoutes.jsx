// ProtectedRoutes.jsx
import { useEffect, useState } from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { ROUTES } from '../routes/ConstantRoute';
import { checkAuth } from '../api/fetchApi';

export function ProtectedRoutes() {
  const [loading, setLoading] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);
  // const [userRole, setUserRole] = useState(null);

  const location = useLocation();

  useEffect(() => {
    async function validate() {
      const result = await checkAuth();
      setAuthenticated(result);
      // setUserRole(localStorage.getItem('user'));
      setLoading(false);
    }
    validate();
  }, []);

  if (loading) return null;

  if (!authenticated) return <Navigate to={ROUTES.auth.login} replace />;

  return <Outlet />;
}
