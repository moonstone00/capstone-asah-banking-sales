import { Navigate, Outlet, useOutletContext } from "react-router-dom";

export function AdminRoute() {
  const { user } = useOutletContext();

  if (user.role !== "admin") {
    return <Navigate to="/forbidden" replace />;
  }

  return <Outlet />;
}
