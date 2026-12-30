/**
 * Navbar.jsx — Top navigation bar
 * Clean, minimal: page title, search, notifications dropdown, user menu
 *
 * @author Neeraj Yadav
 */

import { useState, useRef, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Menu, Search, Bell, ChevronDown, User, Settings, LogOut } from 'lucide-react';
import { useAuth }    from '../../context/AuthContext.jsx';
import ThemeToggle   from '../shared/ThemeToggle.jsx';
import { cn }        from '../../utils/cn.js';
import toast         from 'react-hot-toast';

const NOTIFICATIONS = [
  { id: 1, text: 'New patient Rahul Sharma registered.',          time: '5m ago',  read: false, dot: 'bg-primary-500' },
  { id: 2, text: "Dr. Arjun Mehta's appointment cancelled.",      time: '1h ago',  read: false, dot: 'bg-rose-500' },
  { id: 3, text: 'Lab report for Vikram Singh (P-005) is ready.', time: '3h ago',  read: true,  dot: 'bg-teal-500' },
  { id: 4, text: 'System maintenance scheduled for tomorrow.',    time: '1d ago',  read: true,  dot: 'bg-amber-500' },
];

// Map path → page title
const PAGE_TITLES = {
  '/dashboard':              'Dashboard',
  '/dashboard/patients':     'Patients',
  '/dashboard/doctors':      'Doctors',
  '/dashboard/appointments': 'Appointments',
  '/dashboard/reports':      'Reports',
  '/dashboard/settings':     'Settings',
  '/dashboard/about':        'About',
};

export default function Navbar({ onMenuClick }) {
  const { user, logout } = useAuth();
  const navigate  = useNavigate();
  const location  = useLocation();

  const [showNotif,   setShowNotif]   = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [search,      setSearch]      = useState('');

  const notifRef   = useRef(null);
  const profileRef = useRef(null);

  const unread = NOTIFICATIONS.filter(n => !n.read).length;
  const pageTitle = PAGE_TITLES[location.pathname] || 'Dashboard';

  const initials = user?.name
    ? user.name.split(' ').map(n => n[0]).slice(0, 2).join('').toUpperCase()
    : '?';

  useEffect(() => {
    function handle(e) {
      if (notifRef.current   && !notifRef.current.contains(e.target))   setShowNotif(false);
      if (profileRef.current && !profileRef.current.contains(e.target)) setShowProfile(false);
    }
    document.addEventListener('mousedown', handle);
    return () => document.removeEventListener('mousedown', handle);
  }, []);

  function handleLogout() {
    setShowProfile(false);
    logout();
    toast.success('Logged out.');
    navigate('/login');
  }

  return (
    <header className="sticky top-0 z-20 bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700">
      <div className="flex items-center h-14 px-4 lg:px-6 gap-3">

        {/* ── Left ─────────────────────────────────────── */}
        <div className="flex items-center gap-3 flex-1 min-w-0">
          {/* Hamburger (mobile) */}
          <button
            onClick={onMenuClick}
            className="lg:hidden p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
            aria-label="Open navigation"
          >
            <Menu size={18} />
          </button>

          {/* Page title */}
          <h2 className="text-sm font-semibold text-slate-900 dark:text-white hidden lg:block">
            {pageTitle}
          </h2>

          {/* Search */}
          <div className="hidden sm:flex items-center gap-2 ml-2 lg:ml-4 bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-1.5 w-56 xl:w-72 focus-within:border-primary-400 focus-within:bg-white dark:focus-within:bg-slate-900 transition-all">
            <Search size={14} className="text-slate-400 flex-shrink-0" />
            <input
              type="search"
              placeholder="Search patients, doctors…"
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="bg-transparent text-xs text-slate-700 dark:text-slate-200 placeholder-slate-400 focus:outline-none w-full"
            />
          </div>
        </div>

        {/* ── Right ────────────────────────────────────── */}
        <div className="flex items-center gap-1">

          {/* Theme toggle */}
          <ThemeToggle />

          {/* Notifications */}
          <div className="relative" ref={notifRef}>
            <button
              onClick={() => { setShowNotif(p => !p); setShowProfile(false); }}
              className="relative p-2 rounded-lg text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
              aria-label="Notifications"
            >
              <Bell size={17} />
              {unread > 0 && (
                <span className="notif-badge">{unread}</span>
              )}
            </button>

            {/* Notifications panel */}
            {showNotif && (
              <div className="absolute right-0 top-full mt-2 w-80 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 shadow-card-lg overflow-hidden z-50 animate-scale-in">
                <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100 dark:border-slate-700">
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-white">Notifications</h3>
                  {unread > 0 && (
                    <span className="text-xs bg-rose-50 dark:bg-rose-900/20 text-rose-600 dark:text-rose-400 border border-rose-200 dark:border-rose-800 px-2 py-0.5 rounded-full font-medium">
                      {unread} unread
                    </span>
                  )}
                </div>
                <div className="max-h-72 overflow-y-auto divide-y divide-slate-50 dark:divide-slate-700/60">
                  {NOTIFICATIONS.map(n => (
                    <div
                      key={n.id}
                      className={cn(
                        'flex items-start gap-3 px-4 py-3 hover:bg-slate-50 dark:hover:bg-slate-700/40 cursor-pointer transition-colors',
                        !n.read && 'bg-primary-50/50 dark:bg-primary-900/10'
                      )}
                    >
                      <span className={cn('status-dot mt-1.5 flex-shrink-0', n.dot)} />
                      <div className="min-w-0">
                        <p className="text-xs text-slate-700 dark:text-slate-200 leading-relaxed">{n.text}</p>
                        <p className="text-[10px] text-slate-400 mt-0.5">{n.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="px-4 py-2.5 border-t border-slate-100 dark:border-slate-700 text-center">
                  <button className="text-xs text-primary-600 dark:text-primary-400 font-medium hover:underline">
                    Mark all as read
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* User profile */}
          <div className="relative ml-0.5" ref={profileRef}>
            <button
              onClick={() => { setShowProfile(p => !p); setShowNotif(false); }}
              className="flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
              aria-label="User menu"
            >
              <div className="w-7 h-7 rounded-full bg-primary-600 text-white font-bold text-xs flex items-center justify-center flex-shrink-0">
                {initials}
              </div>
              <div className="hidden sm:block text-left">
                <p className="text-xs font-semibold text-slate-800 dark:text-white leading-tight max-w-[80px] truncate">
                  {user?.name?.split(' ')[0]}
                </p>
                <p className="text-[10px] text-slate-400 leading-tight">{user?.role}</p>
              </div>
              <ChevronDown size={12} className="text-slate-400 hidden sm:block" />
            </button>

            {/* Profile dropdown */}
            {showProfile && (
              <div className="absolute right-0 top-full mt-2 w-52 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 shadow-card-lg overflow-hidden z-50 animate-scale-in">
                <div className="px-4 py-3 border-b border-slate-100 dark:border-slate-700">
                  <p className="text-xs font-semibold text-slate-900 dark:text-white">{user?.name}</p>
                  <p className="text-[10px] text-slate-400 truncate mt-0.5">{user?.email}</p>
                </div>
                <div className="py-1">
                  <button
                    onClick={() => { setShowProfile(false); navigate('/dashboard/settings'); }}
                    className="flex items-center gap-2.5 w-full px-4 py-2 text-xs text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
                  >
                    <User size={13} /> Profile & Settings
                  </button>
                  <button
                    onClick={() => { setShowProfile(false); navigate('/dashboard/settings'); }}
                    className="flex items-center gap-2.5 w-full px-4 py-2 text-xs text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
                  >
                    <Settings size={13} /> Preferences
                  </button>
                </div>
                <div className="py-1 border-t border-slate-100 dark:border-slate-700">
                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-2.5 w-full px-4 py-2 text-xs text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-900/20 transition-colors"
                  >
                    <LogOut size={13} /> Logout
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
