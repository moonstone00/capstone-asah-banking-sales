import {
  BrowserRouter as Router,
  Routes,
  Route, Navigate,
} from 'react-router-dom';
import { ROUTES } from '../routes/ConstantRoute';
import Dashboard from '../pages/dashboard/Dashboard';
import { UnprotectedRoutes } from '../config/UnprotectedRoutes';
import { ProtectedRoutes } from '../config/ProtectedRoutes';
import  Layout  from '../components/Layout';
import Nasabah from '../pages/nasabah/Nasabah';
import Settings from '../pages/settings/Settings';
import PredictData from '../pages/nasabah/isAdmin/predict/PredictData';
import SignIn from '../pages/auth/SignIn';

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
          <Route path={ROUTES.dashboard} element={<Layout><Dashboard /></Layout>} />

          <Route path={ROUTES.nasabah.table} element={<Layout><Nasabah /></Layout>} />

          <Route path={ROUTES.nasabah.predict} element={<Layout><PredictData /></Layout>} />

          <Route path={ROUTES.settings} element={<Layout><Settings /></Layout>} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;