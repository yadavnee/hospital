/**
 * Sidebar.jsx — Dark sidebar navigation (Linear-inspired)
 * Features: dark #0F172A bg, active accent bar, user avatar, mobile drawer
 *
 * @author Neeraj Yadav
 */

import { NavLink, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard, Users, Stethoscope, CalendarDays,
  FileBarChart, Settings, Info, LogOut, Activity, X,
  ChevronRight
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext.jsx';
import toast from 'react-hot-toast';

const NAV_SECTIONS = [
  {
    label: 'Overview',
    items: [
      { path: '/dashboard',              label: 'Dashboard',    icon: LayoutDashboard },
    ],
  },
  {
    label: 'Management',
    items: [
      { path: '/dashboard/patients',     label: 'Patients',     icon: Users },
      { path: '/dashboard/doctors',      label: 'Doctors',      icon: Stethoscope },
      { path: '/dashboard/appointments', label: 'Appointments', icon: CalendarDays },
    ],
  },
  {
    label: 'Data',
    items: [
      { path: '/dashboard/reports',      label: 'Reports',      icon: FileBarChart },
    ],
  },
  {
    label: 'System',
    items: [
      { path: '/dashboard/settings',     label: 'Settings',     icon: Settings },
      { path: '/dashboard/about',        label: 'About',        icon: Info },
    ],
  },
];

const ROLE_COLORS = {
  Admin:        'bg-violet-500/20 text-violet-300',
  Doctor:       'bg-primary-500/20 text-primary-300',
  Receptionist: 'bg-teal-500/20 text-teal-300',
  Patient:      'bg-amber-500/20 text-amber-300',
};

function SidebarContent({ onClose }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    toast.success('Logged out successfully.');
    navigate('/login');
  }

  const initials = user?.name
    ? user.name.split(' ').map(n => n[0]).slice(0, 2).join('').toUpperCase()
    : '?';

  return (
    <aside className="flex flex-col h-full bg-slate-900 border-r border-slate-800 w-64">

      {/* ── Logo ─────────────────────────────────────────── */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-slate-800/80">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center shadow-btn flex-shrink-0">
            <Activity size={15} className="text-white" />
          </div>
          <div>
            <p className="text-sm font-bold text-white leading-tight">MediLink</p>
            <p className="text-[10px] text-slate-500 leading-tight">Hospital System</p>
          </div>
        </div>
        {/* Mobile close */}
        <button
          onClick={onClose}
          className="lg:hidden rounded-lg p-1 text-slate-500 hover:text-slate-300 hover:bg-slate-800 transition-colors"
          aria-label="Close sidebar"
        >
          <X size={16} />
        </button>
      </div>

      {/* ── Navigation ───────────────────────────────────── */}
      <nav className="flex-1 overflow-y-auto px-3 py-3 space-y-4">
        {NAV_SECTIONS.map(section => (
          <div key={section.label}>
            <p className="px-3 text-[10px] font-semibold uppercase tracking-widest text-slate-600 mb-1">
              {section.label}
            </p>
            <div className="space-y-0.5">
              {section.items.map(item => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    end={item.path === '/dashboard'}
                    onClick={onClose}
                    className={({ isActive }) =>
                      `sidebar-link ${isActive ? 'active' : ''}`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <Icon size={16} className={isActive ? 'text-primary-400' : 'text-slate-500'} />
                        <span className="flex-1">{item.label}</span>
                        {isActive && <ChevronRight size={12} className="text-primary-500" />}
                      </>
                    )}
                  </NavLink>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* ── User + Logout ─────────────────────────────────── */}
      <div className="border-t border-slate-800/80 px-3 py-3 space-y-1">
        {/* User info */}
        <div className="flex items-center gap-3 px-3 py-2 rounded-xl mb-1">
          <div className="w-8 h-8 rounded-full bg-primary-600 flex items-center justify-center text-xs font-bold text-white flex-shrink-0">
            {initials}
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-semibold text-slate-200 truncate">{user?.name}</p>
            <span className={`inline-flex text-[9px] font-medium px-1.5 py-0.5 rounded-full mt-0.5 ${ROLE_COLORS[user?.role] || 'bg-slate-700 text-slate-400'}`}>
              {user?.role}
            </span>
          </div>
        </div>

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="sidebar-link w-full text-rose-400 hover:text-rose-300 hover:bg-rose-500/10"
        >
          <LogOut size={15} />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}

export default function Sidebar({ isOpen, onClose }) {
  return (
    <>
      {/* Desktop — always visible */}
      <div className="hidden lg:flex lg:flex-col flex-shrink-0 h-screen sticky top-0">
        <SidebarContent onClose={() => {}} />
      </div>

      {/* Mobile — drawer */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={onClose}
              className="lg:hidden fixed inset-0 z-30 bg-black/60 backdrop-blur-sm"
            />
            <motion.div
              key="drawer"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.22 }}
              className="lg:hidden fixed inset-y-0 left-0 z-40"
            >
              <SidebarContent onClose={onClose} />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
