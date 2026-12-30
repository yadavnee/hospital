/**
 * Register.jsx — Create account page
 * Clean multi-field form with password strength meter
 *
 * @author Neeraj Yadav
 */

import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Phone, Lock, Eye, EyeOff, ChevronDown } from 'lucide-react';
import toast from 'react-hot-toast';

import { useAuth }           from '../context/AuthContext.jsx';
import AuthCard              from '../components/auth/AuthCard.jsx';
import Input                 from '../components/ui/Input.jsx';
import Button                from '../components/ui/Button.jsx';
import PasswordStrengthMeter from '../components/auth/PasswordStrengthMeter.jsx';
import {
  validateName, validateEmail, validatePhone,
  validatePassword, validateConfirmPassword,
} from '../utils/validators.js';
import { USER_ROLES } from '../utils/constants.js';

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm]       = useState({ name: '', email: '', phone: '', role: 'Patient', password: '', confirmPassword: '', terms: false });
  const [errors, setErrors]   = useState({});
  const [showPass, setShowPass] = useState(false);
  const [showConf, setShowConf] = useState(false);
  const [passInfo, setPassInfo] = useState({ strength: 0 });
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    const val = type === 'checkbox' ? checked : value;
    setForm(p => ({ ...p, [name]: val }));
    if (errors[name]) setErrors(p => ({ ...p, [name]: null }));
    if (name === 'password') setPassInfo(validatePassword(value));
  }

  function validate() {
    const errs = {};
    const nameErr = validateName(form.name); if (nameErr) errs.name = nameErr;
    const emailErr = validateEmail(form.email); if (emailErr) errs.email = emailErr;
    const phoneErr = validatePhone(form.phone); if (phoneErr) errs.phone = phoneErr;
    const pInfo = validatePassword(form.password); if (pInfo.error) errs.password = pInfo.error;
    const confErr = validateConfirmPassword(form.password, form.confirmPassword); if (confErr) errs.confirmPassword = confErr;
    if (!form.terms) errs.terms = 'You must accept the terms & conditions.';
    return errs;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    try {
      await register(form);
      toast.success('Account created! Please sign in.');
      navigate('/login');
    } catch (err) {
      toast.error(err.message || 'Registration failed.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthCard
      title="Create your account"
      subtitle="Register to access MediLink"
      footer="© 2024 MediLink · Developed by Neeraj Yadav"
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
        {/* Two-column: name + phone */}
        <div className="grid grid-cols-2 gap-3">
          <Input
            label="Full Name" required id="reg-name" name="name"
            placeholder="Neeraj Yadav"
            value={form.name} onChange={handleChange} error={errors.name}
            leftIcon={<User size={14} />}
          />
          <Input
            label="Phone" required id="reg-phone" name="phone" type="tel"
            placeholder="9876543210"
            value={form.phone} onChange={handleChange} error={errors.phone}
            leftIcon={<Phone size={14} />}
          />
        </div>

        <Input
          label="Email Address" required id="reg-email" name="email" type="email"
          placeholder="you@example.com"
          value={form.email} onChange={handleChange} error={errors.email}
          leftIcon={<Mail size={14} />} autoComplete="email"
        />

        {/* Role */}
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-slate-700 dark:text-slate-300 flex items-center gap-1">
            Role <span className="text-rose-500">*</span>
          </label>
          <div className="relative">
            <select
              name="role" value={form.role} onChange={handleChange}
              className="input-base appearance-none pr-9 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-100"
            >
              {USER_ROLES.map(r => <option key={r.value} value={r.value}>{r.label}</option>)}
            </select>
            <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
          </div>
        </div>

        {/* Password */}
        <div>
          <Input
            label="Password" required id="reg-password" name="password"
            type={showPass ? 'text' : 'password'}
            placeholder="Min. 6 characters"
            value={form.password} onChange={handleChange} error={errors.password}
            leftIcon={<Lock size={14} />}
            rightElement={
              <button type="button" onClick={() => setShowPass(p => !p)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors p-0.5"
                aria-label={showPass ? 'Hide' : 'Show'}>
                {showPass ? <EyeOff size={14} /> : <Eye size={14} />}
              </button>
            }
          />
          {form.password && <PasswordStrengthMeter strength={passInfo.strength} />}
        </div>

        <Input
          label="Confirm Password" required id="reg-confirm" name="confirmPassword"
          type={showConf ? 'text' : 'password'}
          placeholder="Re-enter password"
          value={form.confirmPassword} onChange={handleChange} error={errors.confirmPassword}
          leftIcon={<Lock size={14} />}
          rightElement={
            <button type="button" onClick={() => setShowConf(p => !p)}
              className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors p-0.5"
              aria-label={showConf ? 'Hide' : 'Show'}>
              {showConf ? <EyeOff size={14} /> : <Eye size={14} />}
            </button>
          }
        />

        {/* Terms */}
        <div>
          <label className="flex items-start gap-2 cursor-pointer">
            <input
              type="checkbox" name="terms" checked={form.terms} onChange={handleChange}
              className="mt-0.5 w-4 h-4 rounded border-slate-300 text-primary-600 focus:ring-primary-500 focus:ring-offset-0 cursor-pointer"
            />
            <span className="text-xs text-slate-500 dark:text-slate-400">
              I agree to the{' '}
              <button type="button" className="text-primary-600 dark:text-primary-400 hover:underline">Terms & Conditions</button>
              {' '}and{' '}
              <button type="button" className="text-primary-600 dark:text-primary-400 hover:underline">Privacy Policy</button>
            </span>
          </label>
          {errors.terms && (
            <p className="mt-1 text-xs text-rose-500">{errors.terms}</p>
          )}
        </div>

        <Button type="submit" fullWidth loading={loading} size="lg">
          Create Account
        </Button>
      </form>

      <p className="mt-4 text-center text-xs text-slate-400 dark:text-slate-500">
        Already have an account?{' '}
        <Link to="/login" className="text-primary-600 dark:text-primary-400 font-medium hover:underline">
          Sign in
        </Link>
      </p>
    </AuthCard>
  );
}
