import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './style.css';

import Home          from './pages/Home';
import Login         from './pages/Login';
import Register      from './pages/Register';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword  from './pages/ResetPassword';
import Dashboard     from './pages/Dashboard';
import PublicProfile from './pages/PublicProfile';
import Contact       from './pages/Contact';
import AdminLogin    from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';

const basename = import.meta.env.BASE_URL.replace(/\/$/, '') || '/';

createRoot(document.getElementById('root')).render(
  <BrowserRouter basename={basename}>
    <Routes>
      <Route path="/"                  element={<Home />} />
      <Route path="/login"             element={<Login />} />
      <Route path="/register"          element={<Register />} />
      <Route path="/forgot-password"   element={<ForgotPassword />} />
      <Route path="/reset-password"    element={<ResetPassword />} />
      <Route path="/dashboard"         element={<Dashboard />} />
      <Route path="/contact"           element={<Contact />} />
      <Route path="/admin"             element={<AdminLogin />} />
      <Route path="/admin/dashboard"   element={<AdminDashboard />} />
      <Route path="/:username"         element={<PublicProfile />} />
    </Routes>
  </BrowserRouter>
);
