import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/landing/LandingPage';
import SuperAdminDashboard from './pages/super-admin/SuperAdminDashboard';
import TenantDashboard from './pages/tenant-admin/TenantDashboard';
import Storefront from './pages/storefront/Storefront';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/super-admin/*" element={<SuperAdminDashboard />} />
        <Route path="/admin/*" element={<TenantDashboard />} />
        <Route path="/store/:tenantId/*" element={<Storefront />} />
      </Routes>
    </Router>
  );
}

export default App;
