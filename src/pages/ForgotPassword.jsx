/**
 * ForgotPassword.jsx — Step 1: Enter email to receive OTP
 *
 * @author Neeraj Yadav
 */

import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, ArrowLeft } from 'lucide-react';
import toast from 'react-hot-toast';

import { useAuth }    from '../context/AuthContext.jsx';
import AuthCard       from '../components/auth/AuthCard.jsx';
import Input          from '../components/ui/Input.jsx';
import Button         from '../components/ui/Button.jsx';
import { validateEmail } from '../utils/validators.js';

export default function ForgotPassword() {
  const { sendOtp } = useAuth();
  const navigate    = useNavigate();

  const [email, setEmail]   = useState('');
  const [error, setError]   = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    const err = validateEmail(email);
    if (err) { setError(err); return; }
    setError('');
    setLoading(true);
    try {
      await sendOtp(email);
      toast.success('OTP sent to your email!');
      navigate('/otp-verification', { state: { email } });
    } catch (e) {
      toast.error(e.message || 'Failed to send OTP.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthCard
      title="Forgot password?"
      subtitle="Enter your email and we'll send you a reset OTP"
      footer="© 2024 MediLink · Developed by Neeraj Yadav"
    >
      {/* Step indicator */}
      <div className="flex items-center gap-2 mb-6">
        {[1,2,3].map(step => (
          <div key={step} className="flex items-center gap-2">
            <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-semibold
              ${step === 1 ? 'bg-primary-600 text-white' : 'bg-slate-100 dark:bg-slate-700 text-slate-400 dark:text-slate-500'}`}>
              {step}
            </div>
            {step < 3 && <div className={`h-px flex-1 w-8 ${step < 1 ? 'bg-primary-300' : 'bg-slate-200 dark:bg-slate-700'}`} />}
          </div>
        ))}
        <span className="text-xs text-slate-400 ml-1">Enter email</span>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <Input
          label="Email Address"
          required
          id="forgot-email"
          name="email"
          type="email"
          placeholder="you@hospital.com"
          value={email}
          onChange={e => { setEmail(e.target.value); if (error) setError(''); }}
          error={error}
          leftIcon={<Mail size={15} />}
          autoComplete="email"
          helper="We'll send a 6-digit OTP to this address"
        />

        <Button type="submit" fullWidth loading={loading} size="lg">
          Send OTP
        </Button>
      </form>

      <div className="mt-5 flex justify-center">
        <Link
          to="/login"
          className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors"
        >
          <ArrowLeft size={13} />
          Back to Sign In
        </Link>
      </div>
    </AuthCard>
  );
}
