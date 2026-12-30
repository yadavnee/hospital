/**
 * Login.jsx — Sign in page
 * Clerk-style layout, role tab selector, demo credential fills
 *
 * @author Neeraj Yadav
 */

import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff } from 'lucide-react';
import toast from 'react-hot-toast';

import { useAuth }      from '../context/AuthContext.jsx';
import AuthCard         from '../components/auth/AuthCard.jsx';
import Input            from '../components/ui/Input.jsx';
import Button           from '../components/ui/Button.jsx';
import { validateEmail, validateRequired } from '../utils/validators.js';

const ROLES = [
  { value: 'Admin',        label: 'Admin' },
  { value: 'Doctor',       label: 'Doctor' },
  { value: 'Receptionist', label: 'Reception' },
  { value: 'Patient',      label: 'Patient' },
];

const DEMO_CREDS = [
  { role: 'Admin',        email: 'admin@hospital.com',      pass: 'Admin@123' },
  { role: 'Doctor',       email: 'doctor@hospital.com',     pass: 'Doctor@123' },
  { role: 'Receptionist', email: 'reception@hospital.com',  pass: 'Recep@123' },
  { role: 'Patient',      email: 'patient@hospital.com',    pass: 'Patient@123' },
];

export default function Login() {
  const { login }  = useAuth();
  const navigate   = useNavigate();

  const [form, setForm]         = useState({ email: '', password: '', role: 'Admin', remember: false });
  const [errors, setErrors]     = useState({});
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading]   = useState(false);

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setForm(p => ({ ...p, [name]: type === 'checkbox' ? checked : value }));
    if (errors[name]) setErrors(p => ({ ...p, [name]: null }));
  }

  function validate() {
    const errs = {};
    const emailErr = validateEmail(form.email);
    if (emailErr) errs.email = emailErr;
    const passErr = validateRequired(form.password, 'Password');
    if (passErr) errs.password = passErr;
    return errs;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    try {
      await login({ email: form.email, password: form.password, remember: form.remember });
      toast.success('Welcome back!');
      setTimeout(() => navigate('/dashboard'), 500);
    } catch (err) {
      toast.error(err.message || 'Invalid credentials.');
    } finally {
      setLoading(false);
    }
  }

  function fillDemo(cred) {
    setForm(p => ({ ...p, email: cred.email, password: cred.pass, role: cred.role }));
    setErrors({});
  }

  return (
    <AuthCard
      title="Welcome back"
      subtitle="Sign in to your MediLink account"
      footer="© 2024 MediLink · Developed by Neeraj Yadav"
    >
      {/* Role tabs */}
      <div className="mb-5">
        <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-2">Sign in as</p>
        <div className="grid grid-cols-4 gap-1 p-1 bg-slate-100 dark:bg-slate-900 rounded-xl">
          {ROLES.map(r => (
            <button
              key={r.value}
              type="button"
              onClick={() => setForm(p => ({ ...p, role: r.value }))}
              className={`
                py-1.5 px-1 rounded-lg text-xs font-medium transition-all duration-150
                ${form.role === r.value
                  ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-card'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300'}
              `}
            >
              {r.label}
            </button>
          ))}
        </div>
      </div>

      {/* Demo fills */}
      <div className="mb-5 p-3 bg-slate-50 dark:bg-slate-900/50 rounded-xl border border-slate-100 dark:border-slate-700">
        <p className="text-xs text-slate-400 mb-2">Quick demo fill:</p>
        <div className="flex flex-wrap gap-1.5">
          {DEMO_CREDS.map(c => (
            <button
              key={c.role}
              type="button"
              onClick={() => fillDemo(c)}
              className="text-xs px-2.5 py-1 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-primary-300 hover:text-primary-600 dark:hover:text-primary-400 transition-all"
            >
              {c.role}
            </button>
          ))}
        </div>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <Input
          label="Email Address"
          required
          id="login-email"
          name="email"
          type="email"
          placeholder="you@hospital.com"
          value={form.email}
          onChange={handleChange}
          error={errors.email}
          leftIcon={<Mail size={15} />}
          autoComplete="email"
        />

        <Input
          label="Password"
          required
          id="login-password"
          name="password"
          type={showPass ? 'text' : 'password'}
          placeholder="••••••••"
          value={form.password}
          onChange={handleChange}
          error={errors.password}
          leftIcon={<Lock size={15} />}
          autoComplete="current-password"
          rightElement={
            <button
              type="button"
              onClick={() => setShowPass(p => !p)}
              className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors p-0.5"
              aria-label={showPass ? 'Hide password' : 'Show password'}
            >
              {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
            </button>
          }
        />

        {/* Remember + forgot */}
        <div className="flex items-center justify-between">
          <label className="flex items-center gap-2 cursor-pointer group">
            <input
              type="checkbox"
              name="remember"
              checked={form.remember}
              onChange={handleChange}
              className="w-4 h-4 rounded border-slate-300 text-primary-600 focus:ring-primary-500 focus:ring-offset-0 cursor-pointer"
            />
            <span className="text-xs text-slate-500 dark:text-slate-400 group-hover:text-slate-700 dark:group-hover:text-slate-300 transition-colors">
              Remember me
            </span>
          </label>
          <Link
            to="/forgot-password"
            className="text-xs text-primary-600 dark:text-primary-400 hover:text-primary-700 hover:underline"
          >
            Forgot password?
          </Link>
        </div>

        <Button type="submit" fullWidth loading={loading} size="lg" className="mt-1">
          Sign In
        </Button>
      </form>

      <p className="mt-5 text-center text-xs text-slate-400 dark:text-slate-500">
        Don&apos;t have an account?{' '}
        <Link to="/register" className="text-primary-600 dark:text-primary-400 font-medium hover:underline">
          Create one
        </Link>
      </p>
    </AuthCard>
  );
}
