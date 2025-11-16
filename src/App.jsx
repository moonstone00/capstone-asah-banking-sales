import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { SignIn } from './pages/auth/SignIn';
import { ROUTES } from './routes/ConstantRoute';
import Dashboard from './pages/dashboard/Dashboard';

function App() {
  return (
    <Router>
      <Routes>
        <Route path={ROUTES.auth.login} element={<SignIn />} />
        <Route path="/" element={<Dashboard />} />
      </Routes>
    </Router>
  );
}

export default App;
