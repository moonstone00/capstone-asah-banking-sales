import { useEffect, useState } from 'react';
import { checkAuth } from '../api/fetchApi';
import { Navigate, Outlet } from 'react-router-dom';
import { ROUTES } from '../routes/ConstantRoute';

export function ProtectedRoutes() {
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(null);

  useEffect(() => {
    const validate = async () => {
      const status = await checkAuth();
      setIsAuthenticated(status);
      setIsLoading(false);
    };

    validate();
  }, []);

  if (isLoading) return null;

  if (!isAuthenticated) {
    return <Navigate to={ROUTES.auth.login} replace />;
  }

  return <Outlet />;
}
