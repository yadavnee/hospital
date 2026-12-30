/**
 * Settings.jsx — User settings and preferences
 * Profile, change password, dark mode toggle, danger zone
 *
 * @author Neeraj Yadav
 */

import { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Lock, Eye, EyeOff, LogOut, Moon, Sun, Bell, Shield } from 'lucide-react';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

import { useAuth }        from '../../context/AuthContext.jsx';
import { useTheme }       from '../../context/ThemeContext.jsx';
import Card               from '../../components/ui/Card.jsx';
import Input              from '../../components/ui/Input.jsx';
import Button             from '../../components/ui/Button.jsx';

const ROLE_COLORS = {
  Admin:        'bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-300',
  Doctor:       'bg-primary-100 text-primary-700 dark:bg-primary-900/30 dark:text-primary-300',
  Receptionist: 'bg-teal-100 text-teal-700 dark:bg-teal-900/30 dark:text-teal-300',
  Patient:      'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300',
};

function SectionHeader({ icon: Icon, title, description }) {
  return (
    <div className="flex items-start gap-3 mb-5 pb-4 border-b border-slate-100 dark:border-slate-700">
      <div className="w-8 h-8 bg-slate-100 dark:bg-slate-700 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
        <Icon size={15} className="text-slate-600 dark:text-slate-400" />
      </div>
      <div>
        <h2 className="text-sm font-semibold text-slate-900 dark:text-white">{title}</h2>
        {description && <p className="text-xs text-slate-400 mt-0.5">{description}</p>}
      </div>
    </div>
  );
}

function Toggle({ checked, onChange, label }) {
  return (
    <label className="flex items-center justify-between cursor-pointer">
      <span className="text-sm text-slate-700 dark:text-slate-300">{label}</span>
      <div
        onClick={() => onChange(!checked)}
        className={`relative w-10 h-5 rounded-full transition-colors duration-200 ${checked ? 'bg-primary-600' : 'bg-slate-300 dark:bg-slate-600'}`}
      >
        <div className={`absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform duration-200 ${checked ? 'translate-x-5' : 'translate-x-0'}`} />
      </div>
    </label>
  );
}

export default function Settings() {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const [passForm, setPassForm] = useState({ current: '', newPass: '', confirm: '' });
  const [showPass, setShowPass] = useState({ current: false, newPass: false, confirm: false });
  const [passLoading, setPassLoading] = useState(false);
  const [notifSettings, setNotifSettings] = useState({ appointments: true, reports: false, emergency: true });

  const initials = user?.name
    ? user.name.split(' ').map(n => n[0]).slice(0, 2).join('').toUpperCase()
    : '?';

  async function handlePassChange(e) {
    e.preventDefault();
    if (!passForm.current) { toast.error('Enter current password.'); return; }
    if (passForm.newPass.length < 6) { toast.error('New password must be at least 6 characters.'); return; }
    if (passForm.newPass !== passForm.confirm) { toast.error('Passwords do not match.'); return; }
    setPassLoading(true);
    await new Promise(r => setTimeout(r, 800));
    toast.success('Password updated successfully!');
    setPassForm({ current: '', newPass: '', confirm: '' });
    setPassLoading(false);
  }

  function handleLogout() {
    logout();
    toast.success('Logged out.');
    navigate('/login');
  }

  return (
    <div className="space-y-5 max-w-3xl">

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}
      >
        <h1 className="text-xl font-bold text-slate-900 dark:text-white">Settings</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">Manage your account and preferences</p>
      </motion.div>

      {/* ── Profile ─────────────────────────────────────── */}
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.06, duration: 0.25 }}>
        <Card>
          <SectionHeader icon={User} title="Profile" description="Your account information" />
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-primary-600 text-white font-bold text-xl flex items-center justify-center flex-shrink-0">
              {initials}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-lg font-bold text-slate-900 dark:text-white">{user?.name}</p>
              <p className="text-sm text-slate-500 dark:text-slate-400 truncate">{user?.email}</p>
              <span className={`inline-flex text-xs font-medium px-2.5 py-1 rounded-full mt-2 ${ROLE_COLORS[user?.role] || 'bg-slate-100 text-slate-600'}`}>
                {user?.role}
              </span>
            </div>
          </div>
          <div className="mt-5 grid sm:grid-cols-2 gap-4 pt-4 border-t border-slate-100 dark:border-slate-700">
            <div>
              <p className="text-xs text-slate-400 mb-0.5">Full Name</p>
              <p className="text-sm font-medium text-slate-800 dark:text-white">{user?.name}</p>
            </div>
            <div>
              <p className="text-xs text-slate-400 mb-0.5">Email</p>
              <p className="text-sm font-medium text-slate-800 dark:text-white">{user?.email}</p>
            </div>
            <div>
              <p className="text-xs text-slate-400 mb-0.5">Role</p>
              <p className="text-sm font-medium text-slate-800 dark:text-white">{user?.role}</p>
            </div>
            <div>
              <p className="text-xs text-slate-400 mb-0.5">User ID</p>
              <p className="text-sm font-medium text-slate-800 dark:text-white font-mono">USR-{user?.id?.toString().padStart(4, '0')}</p>
            </div>
          </div>
        </Card>
      </motion.div>

      {/* ── Password ────────────────────────────────────── */}
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.12, duration: 0.25 }}>
        <Card>
          <SectionHeader icon={Lock} title="Change Password" description="Use a strong password for security" />
          <form onSubmit={handlePassChange} className="space-y-4">
            <Input
              label="Current Password" id="curr-pass" name="current"
              type={showPass.current ? 'text' : 'password'}
              placeholder="••••••••"
              value={passForm.current}
              onChange={e => setPassForm(p => ({ ...p, current: e.target.value }))}
              leftIcon={<Lock size={14} />}
              rightElement={
                <button type="button" onClick={() => setShowPass(p => ({ ...p, current: !p.current }))}
                  className="text-slate-400 hover:text-slate-600 transition-colors p-0.5">
                  {showPass.current ? <EyeOff size={14} /> : <Eye size={14} />}
                </button>
              }
            />
            <div className="grid sm:grid-cols-2 gap-4">
              <Input
                label="New Password" id="new-pass" name="newPass"
                type={showPass.newPass ? 'text' : 'password'}
                placeholder="Min. 6 characters"
                value={passForm.newPass}
                onChange={e => setPassForm(p => ({ ...p, newPass: e.target.value }))}
                leftIcon={<Lock size={14} />}
                rightElement={
                  <button type="button" onClick={() => setShowPass(p => ({ ...p, newPass: !p.newPass }))}
                    className="text-slate-400 hover:text-slate-600 transition-colors p-0.5">
                    {showPass.newPass ? <EyeOff size={14} /> : <Eye size={14} />}
                  </button>
                }
              />
              <Input
                label="Confirm Password" id="conf-pass" name="confirm"
                type={showPass.confirm ? 'text' : 'password'}
                placeholder="Re-enter"
                value={passForm.confirm}
                onChange={e => setPassForm(p => ({ ...p, confirm: e.target.value }))}
                leftIcon={<Lock size={14} />}
                rightElement={
                  <button type="button" onClick={() => setShowPass(p => ({ ...p, confirm: !p.confirm }))}
                    className="text-slate-400 hover:text-slate-600 transition-colors p-0.5">
                    {showPass.confirm ? <EyeOff size={14} /> : <Eye size={14} />}
                  </button>
                }
              />
            </div>
            <div className="flex justify-end">
              <Button type="submit" size="md" loading={passLoading}>
                Update Password
              </Button>
            </div>
          </form>
        </Card>
      </motion.div>

      {/* ── Preferences ─────────────────────────────────── */}
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.18, duration: 0.25 }}>
        <Card>
          <SectionHeader icon={Bell} title="Preferences" description="Display and notification settings" />
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-800 dark:text-white">Dark Mode</p>
                <p className="text-xs text-slate-400 mt-0.5">Switch between light and dark theme</p>
              </div>
              <button
                onClick={toggleTheme}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors border ${
                  theme === 'dark'
                    ? 'bg-slate-800 border-slate-600 text-slate-200'
                    : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                {theme === 'dark' ? <Moon size={13} /> : <Sun size={13} />}
                {theme === 'dark' ? 'Dark' : 'Light'}
              </button>
            </div>

            <div className="border-t border-slate-100 dark:border-slate-700 pt-4 space-y-3">
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Notifications</p>
              <Toggle
                checked={notifSettings.appointments}
                onChange={v => setNotifSettings(p => ({ ...p, appointments: v }))}
                label="Appointment reminders"
              />
              <Toggle
                checked={notifSettings.reports}
                onChange={v => setNotifSettings(p => ({ ...p, reports: v }))}
                label="Report ready alerts"
              />
              <Toggle
                checked={notifSettings.emergency}
                onChange={v => setNotifSettings(p => ({ ...p, emergency: v }))}
                label="Emergency case notifications"
              />
            </div>
          </div>
        </Card>
      </motion.div>

      {/* ── Danger zone ─────────────────────────────────── */}
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.24, duration: 0.25 }}>
        <Card>
          <SectionHeader icon={Shield} title="Account Actions" description="Sign out or manage your session" />
          <div className="flex flex-col sm:flex-row gap-3">
            <Button
              variant="outline"
              size="md"
              leftIcon={<LogOut size={14} />}
              onClick={handleLogout}
            >
              Sign Out
            </Button>
            <Button variant="danger" size="md">
              Delete Account
            </Button>
          </div>
          <p className="text-xs text-slate-400 mt-3">Deleting your account is irreversible. All data will be permanently removed.</p>
        </Card>
      </motion.div>
    </div>
  );
}
