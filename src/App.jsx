import {
  BrowserRouter as Router,
  Routes,
  Route, Navigate,
} from 'react-router-dom';

import { ROUTES } from './routes/ConstantRoute';
import Dashboard from './pages/dashboard/Dashboard';
import { UnprotectedRoutes } from './config/UnprotectedRoutes';
import { ProtectedRoutes } from './config/ProtectedRoutes';
import  Layout  from './components/Layout';
import Nasabah from './pages/nasabah/Nasabah';
import Setting from './pages/setting/Setting';
import PredictData from './pages/nasabah/isAdmin/predict/PredictData';
import SignIn from './pages/auth/SignIn';
import NotFound from './pages/404/NotFound';
import LandingPage from "./pages/landing/LandingPage";


function App() {

  return (
    <Router>
      <Routes>
        <Route element={<UnprotectedRoutes />}>
          <Route path="/" element={<LandingPage />} />
          <Route path={ROUTES.auth.login} element={<SignIn />} />
        </Route>

        {/* Page tersembunyi/wajib login */}
        <Route element={<ProtectedRoutes />}>
        
          <Route path={ROUTES.dashboard} element={<Layout><Dashboard /></Layout>} />

          <Route path={ROUTES.nasabah.table} element={<Layout><Nasabah /></Layout>} />

          {
            localStorage.getItem("user") === "admin" && (
              <Route path={ROUTES.nasabah.predict} element={<Layout><PredictData /></Layout>} />
            )
          }

          <Route path={ROUTES.settings} element={<Layout><Setting /></Layout>} />
        </Route>

        <Route path="*" element={<NotFound/>} />
      </Routes>
    </Router>
  );
}

export default App;