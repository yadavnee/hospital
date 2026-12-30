/**
 * OTPVerification.jsx — Step 2: 6-digit OTP entry
 * Features: auto-focus, auto-advance, paste support, resend timer
 *
 * @author Neeraj Yadav
 */

import { useState, useRef, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { ArrowLeft, RefreshCw } from 'lucide-react';
import toast from 'react-hot-toast';

import { useAuth }  from '../context/AuthContext.jsx';
import AuthCard     from '../components/auth/AuthCard.jsx';
import Button       from '../components/ui/Button.jsx';

const OTP_LENGTH = 6;
const RESEND_SECONDS = 60;

export default function OTPVerification() {
  const { verifyOtp, sendOtp } = useAuth();
  const navigate  = useNavigate();
  const location  = useLocation();
  const email     = location.state?.email || '';

  const [otp, setOtp]         = useState(Array(OTP_LENGTH).fill(''));
  const [error, setError]     = useState('');
  const [loading, setLoading] = useState(false);
  const [resend, setResend]   = useState(RESEND_SECONDS);
  const inputRefs = useRef([]);

  // Resend countdown
  useEffect(() => {
    if (resend <= 0) return;
    const t = setTimeout(() => setResend(r => r - 1), 1000);
    return () => clearTimeout(t);
  }, [resend]);

  function handleChange(index, value) {
    if (!/^\d?$/.test(value)) return;
    const next = [...otp];
    next[index] = value;
    setOtp(next);
    setError('');
    if (value && index < OTP_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  }

  function handleKeyDown(index, e) {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  }

  function handlePaste(e) {
    e.preventDefault();
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, OTP_LENGTH);
    if (!pasted) return;
    const next = Array(OTP_LENGTH).fill('');
    pasted.split('').forEach((d, i) => { next[i] = d; });
    setOtp(next);
    inputRefs.current[Math.min(pasted.length, OTP_LENGTH - 1)]?.focus();
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const code = otp.join('');
    if (code.length < OTP_LENGTH) { setError('Please enter all 6 digits.'); return; }
    setLoading(true);
    try {
      const res = await verifyOtp(email, code);
      toast.success('OTP verified!');
      navigate('/reset-password', { state: { email, token: res.token } });
    } catch (err) {
      setError(err.message || 'Invalid OTP.');
      setOtp(Array(OTP_LENGTH).fill(''));
      inputRefs.current[0]?.focus();
    } finally {
      setLoading(false);
    }
  }

  async function handleResend() {
    try {
      await sendOtp(email);
      setResend(RESEND_SECONDS);
      setOtp(Array(OTP_LENGTH).fill(''));
      setError('');
      toast.success('OTP resent!');
      inputRefs.current[0]?.focus();
    } catch (err) {
      toast.error('Failed to resend OTP.');
    }
  }

  return (
    <AuthCard
      title="Check your email"
      subtitle={email ? `We sent a 6-digit code to ${email}` : 'Enter the 6-digit code from your email'}
      footer="© 2024 MediLink · Developed by Neeraj Yadav"
    >
      {/* Step indicator */}
      <div className="flex items-center gap-2 mb-6">
        {[1,2,3].map(step => (
          <div key={step} className="flex items-center gap-2">
            <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-semibold
              ${step <= 2 ? 'bg-primary-600 text-white' : 'bg-slate-100 dark:bg-slate-700 text-slate-400 dark:text-slate-500'}`}>
              {step < 2 ? '✓' : step}
            </div>
            {step < 3 && <div className={`h-px w-8 ${step < 2 ? 'bg-primary-400' : 'bg-slate-200 dark:bg-slate-700'}`} />}
          </div>
        ))}
        <span className="text-xs text-slate-400 ml-1">Enter OTP</span>
      </div>

      <form onSubmit={handleSubmit} noValidate>
        {/* OTP boxes */}
        <div className="flex gap-2.5 justify-center mb-4" onPaste={handlePaste}>
          {otp.map((digit, i) => (
            <input
              key={i}
              ref={el => { inputRefs.current[i] = el; }}
              type="number"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={e => handleChange(i, e.target.value.slice(-1))}
              onKeyDown={e => handleKeyDown(i, e)}
              className={`otp-input ${error ? 'border-rose-500' : ''}`}
              aria-label={`OTP digit ${i + 1}`}
            />
          ))}
        </div>

        {error && (
          <p className="text-center text-xs text-rose-500 mb-3 animate-fade-in">{error}</p>
        )}

        {/* Hint */}
        <p className="text-center text-xs text-slate-400 mb-5">
          Hint: use <code className="bg-slate-100 dark:bg-slate-700 px-1.5 py-0.5 rounded text-slate-600 dark:text-slate-300 font-mono">123456</code> for demo
        </p>

        <Button type="submit" fullWidth loading={loading} size="lg">
          Verify OTP
        </Button>
      </form>

      {/* Resend */}
      <div className="mt-4 text-center">
        {resend > 0 ? (
          <p className="text-xs text-slate-400">
            Resend OTP in <span className="font-semibold text-slate-600 dark:text-slate-300">{resend}s</span>
          </p>
        ) : (
          <button
            onClick={handleResend}
            className="inline-flex items-center gap-1.5 text-xs text-primary-600 dark:text-primary-400 hover:underline font-medium"
          >
            <RefreshCw size={12} />
            Resend OTP
          </button>
        )}
      </div>

      <div className="mt-4 flex justify-center">
        <Link to="/forgot-password"
          className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors">
          <ArrowLeft size={13} />
          Change email
        </Link>
      </div>
    </AuthCard>
  );
}
