/**
 * App.jsx — Root component with routing setup
 *
 * @author Neeraj Yadav
 */

import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext.jsx';

// Auth pages
import Welcome         from './pages/Welcome.jsx';
import Login           from './pages/Login.jsx';
import Register        from './pages/Register.jsx';
import ForgotPassword  from './pages/ForgotPassword.jsx';
import OTPVerification from './pages/OTPVerification.jsx';
import ResetPassword   from './pages/ResetPassword.jsx';

// Dashboard layout + pages
import DashboardLayout  from './components/layout/DashboardLayout.jsx';
import Dashboard        from './pages/dashboard/Dashboard.jsx';
import Patients         from './pages/dashboard/Patients.jsx';
import Doctors          from './pages/dashboard/Doctors.jsx';
import Appointments     from './pages/dashboard/Appointments.jsx';
import Reports          from './pages/dashboard/Reports.jsx';
import Settings         from './pages/dashboard/Settings.jsx';
import About            from './pages/dashboard/About.jsx';

// ─── Protected Route Guard ────────────────────────────────────────────────────
function ProtectedRoute({ children }) {
  const { isAuthenticated, loading } = useAuth();
  if (loading) return null; // Wait for rehydration
  return isAuthenticated ? children : <Navigate to="/login" replace />;
}

// ─── Public Route Guard (redirect if already logged in) ───────────────────────
function PublicRoute({ children }) {
  const { isAuthenticated, loading } = useAuth();
  if (loading) return null;
  return isAuthenticated ? <Navigate to="/dashboard" replace /> : children;
}

export default function App() {
  return (
    <Routes>
      {/* ── Public auth routes ── */}
      <Route path="/" element={<PublicRoute><Welcome /></PublicRoute>} />
      <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />
      <Route path="/register" element={<PublicRoute><Register /></PublicRoute>} />
      <Route path="/forgot-password" element={<PublicRoute><ForgotPassword /></PublicRoute>} />
      <Route path="/otp-verification" element={<PublicRoute><OTPVerification /></PublicRoute>} />
      <Route path="/reset-password" element={<PublicRoute><ResetPassword /></PublicRoute>} />

      {/* ── Protected dashboard routes ── */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route index      element={<Dashboard />} />
        <Route path="patients"     element={<Patients />} />
        <Route path="doctors"      element={<Doctors />} />
        <Route path="appointments" element={<Appointments />} />
        <Route path="reports"      element={<Reports />} />
        <Route path="settings"     element={<Settings />} />
        <Route path="about"        element={<About />} />
      </Route>

      {/* ── Fallback ── */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
