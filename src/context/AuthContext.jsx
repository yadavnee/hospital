/**
 * AuthContext.jsx
 * Global authentication state. JWT-ready — replace mock logic
 * with real API calls at the marked TODO comments.
 *
 * @author Neeraj Yadav
 */

import { createContext, useContext, useState, useEffect, useCallback } from 'react';

const AuthContext = createContext(null);

// ─── Mock user store (replace with API) ───────────────────────────────────────
const MOCK_USERS = [
  { id: 1, name: 'Admin User',      email: 'admin@hospital.com',       password: 'Admin@123',  role: 'Admin' },
  { id: 2, name: 'Dr. Priya Sharma',email: 'doctor@hospital.com',      password: 'Doctor@123', role: 'Doctor' },
  { id: 3, name: 'Ravi Reception',  email: 'reception@hospital.com',   password: 'Recep@123',  role: 'Receptionist' },
  { id: 4, name: 'Patient Rahul',   email: 'patient@hospital.com',     password: 'Patient@123',role: 'Patient' },
];

export function AuthProvider({ children }) {
  const [user, setUser]       = useState(null);
  const [loading, setLoading] = useState(true); // initial auth check

  // ── Rehydrate from localStorage on mount ──────────────────────────────────
  useEffect(() => {
    try {
      const stored = localStorage.getItem('hms_user');
      if (stored) setUser(JSON.parse(stored));
    } catch {
      localStorage.removeItem('hms_user');
    } finally {
      setLoading(false);
    }
  }, []);

  // ── Login ──────────────────────────────────────────────────────────────────
  // TODO: Replace with POST /api/auth/login — receive JWT, store in localStorage
  const login = useCallback(async ({ email, password, remember }) => {
    const found = MOCK_USERS.find(
      u => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );
    if (!found) throw new Error('Invalid email or password.');

    const sessionUser = { id: found.id, name: found.name, email: found.email, role: found.role };
    setUser(sessionUser);
    if (remember) {
      localStorage.setItem('hms_user', JSON.stringify(sessionUser));
    }
    return sessionUser;
  }, []);

  // ── Register ───────────────────────────────────────────────────────────────
  // TODO: Replace with POST /api/auth/register
  const register = useCallback(async (formData) => {
    // Simulate network delay
    await new Promise(r => setTimeout(r, 800));
    // In a real app, the server would create the user and return a token
    return { success: true };
  }, []);

  // ── Send OTP (Forgot Password) ─────────────────────────────────────────────
  // TODO: Replace with POST /api/auth/forgot-password
  const sendOtp = useCallback(async (email) => {
    await new Promise(r => setTimeout(r, 600));
    return { success: true };
  }, []);

  // ── Verify OTP ────────────────────────────────────────────────────────────
  // TODO: Replace with POST /api/auth/verify-otp
  const verifyOtp = useCallback(async (email, otp) => {
    await new Promise(r => setTimeout(r, 600));
    if (otp === '123456') return { success: true, token: 'mock-reset-token' };
    throw new Error('Invalid OTP. Please try again.');
  }, []);

  // ── Reset Password ────────────────────────────────────────────────────────
  // TODO: Replace with POST /api/auth/reset-password with token
  const resetPassword = useCallback(async (token, password) => {
    await new Promise(r => setTimeout(r, 600));
    return { success: true };
  }, []);

  // ── Logout ────────────────────────────────────────────────────────────────
  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem('hms_user');
  }, []);

  const value = {
    user,
    loading,
    login,
    register,
    sendOtp,
    verifyOtp,
    resetPassword,
    logout,
    isAuthenticated: !!user,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>');
  return ctx;
}
