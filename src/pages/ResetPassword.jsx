/**
 * ResetPassword.jsx — Step 3: Set new password
 *
 * @author Neeraj Yadav
 */

import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Lock, Eye, EyeOff, CheckCircle } from 'lucide-react';
import toast from 'react-hot-toast';

import { useAuth }       from '../context/AuthContext.jsx';
import AuthCard          from '../components/auth/AuthCard.jsx';
import Input             from '../components/ui/Input.jsx';
import Button            from '../components/ui/Button.jsx';
import PasswordStrengthMeter from '../components/auth/PasswordStrengthMeter.jsx';
import { validatePassword, validateConfirmPassword } from '../utils/validators.js';

export default function ResetPassword() {
  const { resetPassword } = useAuth();
  const navigate  = useNavigate();
  const location  = useLocation();
  const token     = location.state?.token || '';

  const [form, setForm]       = useState({ password: '', confirmPassword: '' });
  const [errors, setErrors]   = useState({});
  const [showPass, setShowPass] = useState(false);
  const [showConf, setShowConf] = useState(false);
  const [passInfo, setPassInfo] = useState({ strength: 0 });
  const [loading, setLoading] = useState(false);
  const [done, setDone]       = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm(p => ({ ...p, [name]: value }));
    if (errors[name]) setErrors(p => ({ ...p, [name]: null }));
    if (name === 'password') setPassInfo(validatePassword(value));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const errs = {};
    const pInfo = validatePassword(form.password);
    if (pInfo.error) errs.password = pInfo.error;
    const confErr = validateConfirmPassword(form.password, form.confirmPassword);
    if (confErr) errs.confirmPassword = confErr;
    if (Object.keys(errs).length) { setErrors(errs); return; }

    setLoading(true);
    try {
      await resetPassword(token, form.password);
      setDone(true);
      toast.success('Password reset successfully!');
    } catch (err) {
      toast.error(err.message || 'Failed to reset password.');
    } finally {
      setLoading(false);
    }
  }

  if (done) {
    return (
      <AuthCard title="Password reset!" subtitle="You can now sign in with your new password" footer="© 2024 MediLink · Developed by Neeraj Yadav">
        <div className="flex flex-col items-center py-4 gap-4">
          <div className="w-14 h-14 bg-emerald-50 dark:bg-emerald-900/20 rounded-full flex items-center justify-center">
            <CheckCircle size={28} className="text-emerald-500" />
          </div>
          <p className="text-sm text-slate-500 dark:text-slate-400 text-center">
            Your password has been updated. Please sign in with your new credentials.
          </p>
          <Button fullWidth size="lg" onClick={() => navigate('/login')}>
            Back to Sign In
          </Button>
        </div>
      </AuthCard>
    );
  }

  return (
    <AuthCard
      title="Set new password"
      subtitle="Choose a strong password for your account"
      footer="© 2024 MediLink · Developed by Neeraj Yadav"
    >
      {/* Step indicator */}
      <div className="flex items-center gap-2 mb-6">
        {[1,2,3].map(step => (
          <div key={step} className="flex items-center gap-2">
            <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-semibold
              ${step <= 3 ? 'bg-primary-600 text-white' : 'bg-slate-100 dark:bg-slate-700 text-slate-400'}`}>
              {step < 3 ? '✓' : step}
            </div>
            {step < 3 && <div className="h-px w-8 bg-primary-400" />}
          </div>
        ))}
        <span className="text-xs text-slate-400 ml-1">New password</span>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div>
          <Input
            label="New Password" required id="reset-password" name="password"
            type={showPass ? 'text' : 'password'}
            placeholder="Min. 6 characters"
            value={form.password} onChange={handleChange} error={errors.password}
            leftIcon={<Lock size={15} />}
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
          label="Confirm Password" required id="reset-confirm" name="confirmPassword"
          type={showConf ? 'text' : 'password'}
          placeholder="Re-enter password"
          value={form.confirmPassword} onChange={handleChange} error={errors.confirmPassword}
          leftIcon={<Lock size={15} />}
          rightElement={
            <button type="button" onClick={() => setShowConf(p => !p)}
              className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors p-0.5"
              aria-label={showConf ? 'Hide' : 'Show'}>
              {showConf ? <EyeOff size={14} /> : <Eye size={14} />}
            </button>
          }
        />

        <Button type="submit" fullWidth loading={loading} size="lg">
          Reset Password
        </Button>
      </form>
    </AuthCard>
  );
}
