import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { SignIn } from './pages/auth/SignIn';
import { ROUTES } from './routes/ConstantRoute';
import Dashboard from './pages/dashboard/Dashboard';
import Nasabah from './pages/nasabah/Nasabah';
import Setting from './pages/setting/Setting';

function App() {
  return (
    <Router>
      <Routes>
        <Route path={ROUTES.auth.login} element={<SignIn />} />
        <Route path="/" element={<Dashboard />} />
        <Route path="/nasabah" element={<Nasabah />} />
        <Route path="/setting" element={<Setting />} />
      </Routes>
    </Router>
  );
}

export default App;
