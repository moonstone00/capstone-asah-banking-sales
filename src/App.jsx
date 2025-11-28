import {
  BrowserRouter as Router,
  Routes,
  Route, Navigate,
} from 'react-router-dom';
import { SignIn } from './pages/auth/SignIn';
import { ROUTES } from './routes/ConstantRoute';
import Dashboard from './pages/dashboard/Dashboard';
import { UnprotectedRoutes } from './config/UnprotectedRoutes';
import { ProtectedRoutes } from './config/ProtectedRoutes';

function App() {
  return (
    <Router>
      <Routes>
        <Route element={<UnprotectedRoutes />}>
          <Route path="/" element={<Navigate to={ROUTES.auth.login} replace />} />
          <Route path={ROUTES.auth.login} element={<SignIn />} />
        </Route>

        {/* Page tersembunyi/wajib login */}
        <Route element={<ProtectedRoutes />}>
          <Route path={ROUTES.dashboard} element={<Dashboard />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
