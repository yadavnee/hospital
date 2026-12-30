/**
 * Dashboard.jsx — Main overview page
 * Stats cards, today's appointments, quick actions, activity feed, hospital snapshot
 *
 * @author Neeraj Yadav
 */

import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Users, Stethoscope, CalendarDays, FileBarChart,
  TrendingUp, TrendingDown, ArrowRight, UserPlus,
  CalendarPlus, Clock, Activity, BedDouble, AlertCircle, Zap
} from 'lucide-react';

import { useAuth }       from '../../context/AuthContext.jsx';
import Card              from '../../components/ui/Card.jsx';
import Badge             from '../../components/ui/Badge.jsx';
import { MOCK_APPOINTMENTS } from '../../utils/constants.js';
import { cn }            from '../../utils/cn.js';

// ── Stats data ──────────────────────────────────────────────────────────────
const STATS = [
  {
    label: 'Total Patients',
    value: '1,284',
    change: '+12%',
    trend: 'up',
    icon: Users,
    iconBg: 'bg-primary-50 dark:bg-primary-900/20',
    iconColor: 'text-primary-600 dark:text-primary-400',
    accentColor: 'bg-primary-500',
  },
  {
    label: 'Active Doctors',
    value: '48',
    change: '+2 this month',
    trend: 'up',
    icon: Stethoscope,
    iconBg: 'bg-teal-50 dark:bg-teal-900/20',
    iconColor: 'text-teal-600 dark:text-teal-400',
    accentColor: 'bg-teal-500',
  },
  {
    label: "Today's Appointments",
    value: '23',
    change: '-3 vs yesterday',
    trend: 'down',
    icon: CalendarDays,
    iconBg: 'bg-amber-50 dark:bg-amber-900/20',
    iconColor: 'text-amber-600 dark:text-amber-400',
    accentColor: 'bg-amber-500',
  },
  {
    label: 'Pending Reports',
    value: '9',
    change: '5 overdue',
    trend: 'down',
    icon: FileBarChart,
    iconBg: 'bg-rose-50 dark:bg-rose-900/20',
    iconColor: 'text-rose-600 dark:text-rose-400',
    accentColor: 'bg-rose-500',
  },
];

// ── Quick actions ─────────────────────────────────────────────────────────────
const QUICK_ACTIONS = [
  { label: 'Add Patient',     icon: UserPlus,     to: '/dashboard/patients',     color: 'bg-primary-600 hover:bg-primary-700 text-white' },
  { label: 'New Appointment', icon: CalendarPlus, to: '/dashboard/appointments', color: 'bg-teal-600 hover:bg-teal-700 text-white' },
  { label: 'View Reports',    icon: FileBarChart, to: '/dashboard/reports',      color: 'bg-slate-700 hover:bg-slate-800 dark:bg-slate-700 dark:hover:bg-slate-600 text-white' },
];

// ── Activity feed ─────────────────────────────────────────────────────────────
const ACTIVITY = [
  { id: 1, text: 'Rahul Sharma checked in for consultation',     time: '10:00 AM', dot: 'bg-primary-500' },
  { id: 2, text: 'Dr. Priya Sharma updated patient records',     time: '09:45 AM', dot: 'bg-teal-500' },
  { id: 3, text: 'Vikram Singh admitted — Emergency Cardiology', time: '09:30 AM', dot: 'bg-rose-500' },
  { id: 4, text: 'Lab report for Anjali Gupta marked ready',    time: '09:00 AM', dot: 'bg-amber-500' },
  { id: 5, text: 'Dr. Suresh Reddy marked leave for 01 Aug',    time: '08:50 AM', dot: 'bg-slate-400' },
];

// ── Hospital snapshot ─────────────────────────────────────────────────────────
const SNAPSHOT = [
  { label: 'Total Beds',       value: '120', icon: BedDouble,    color: 'text-primary-600' },
  { label: 'Available Beds',   value: '34',  icon: BedDouble,    color: 'text-emerald-600' },
  { label: 'OPD Today',        value: '87',  icon: Activity,     color: 'text-teal-600' },
  { label: 'Emergency Cases',  value: '3',   icon: AlertCircle,  color: 'text-rose-600' },
];

// ── Stagger animation helper ──────────────────────────────────────────────────
function fade(delay = 0) {
  return {
    initial: { opacity: 0, y: 10 },
    animate: { opacity: 1, y: 0 },
    transition: { delay, duration: 0.28, ease: 'easeOut' },
  };
}

const RECENT = MOCK_APPOINTMENTS.slice(0, 6);

export default function Dashboard() {
  const { user } = useAuth();

  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';

  return (
    <div className="space-y-5 max-w-[1400px]">

      {/* ── Page header ─────────────────────────────────── */}
      <motion.div {...fade(0)} className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white">
            {greeting}, {user?.name?.split(' ')[0]} 👋
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
            Here&apos;s what&apos;s happening at the clinic today.
          </p>
        </div>
        <div className="flex items-center gap-1.5 text-xs text-slate-400 dark:text-slate-500 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-3 py-1.5 rounded-lg shadow-card">
          <Clock size={13} />
          {new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
        </div>
      </motion.div>

      {/* ── Stats cards ──────────────────────────────────── */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        {STATS.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <motion.div key={stat.label} {...fade(i * 0.06 + 0.05)}>
              <div className="relative bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-card shadow-card overflow-hidden hover:-translate-y-0.5 hover:shadow-card-md transition-all duration-200">
                {/* Accent bar at bottom */}
                <div className={cn('absolute bottom-0 left-0 right-0 h-0.5', stat.accentColor)} />
                <div className="p-5">
                  <div className="flex items-start justify-between mb-3">
                    <div className={cn('w-9 h-9 rounded-xl flex items-center justify-center', stat.iconBg)}>
                      <Icon size={18} className={stat.iconColor} />
                    </div>
                    <span className={cn(
                      'inline-flex items-center gap-1 text-xs font-medium',
                      stat.trend === 'up' ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-500 dark:text-rose-400'
                    )}>
                      {stat.trend === 'up' ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                      {stat.change}
                    </span>
                  </div>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white leading-none">{stat.value}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5">{stat.label}</p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* ── Main grid ────────────────────────────────────── */}
      <div className="grid xl:grid-cols-3 gap-5">

        {/* Appointments table — col-span-2 */}
        <motion.div {...fade(0.28)} className="xl:col-span-2">
          <Card padding={false}>
            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100 dark:border-slate-700">
              <div>
                <h2 className="text-sm font-semibold text-slate-900 dark:text-white">Recent Appointments</h2>
                <p className="text-xs text-slate-400 mt-0.5">Today & upcoming schedule</p>
              </div>
              <Link
                to="/dashboard/appointments"
                className="inline-flex items-center gap-1 text-xs font-medium text-primary-600 dark:text-primary-400 hover:underline"
              >
                View all <ArrowRight size={12} />
              </Link>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full data-table">
                <thead>
                  <tr>
                    <th className="text-left">Patient</th>
                    <th className="text-left hidden sm:table-cell">Doctor</th>
                    <th className="text-left hidden md:table-cell">Time</th>
                    <th className="text-left">Type</th>
                    <th className="text-left">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {RECENT.map(appt => (
                    <tr key={appt.id}>
                      <td>
                        <div className="flex items-center gap-2.5">
                          <div className="w-7 h-7 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-400 text-xs font-bold flex items-center justify-center flex-shrink-0">
                            {appt.patient.charAt(0)}
                          </div>
                          <span className="font-medium text-slate-800 dark:text-white text-xs">{appt.patient}</span>
                        </div>
                      </td>
                      <td className="hidden sm:table-cell text-slate-500 dark:text-slate-400 text-xs">{appt.doctor}</td>
                      <td className="hidden md:table-cell">
                        <p className="text-xs text-slate-500 dark:text-slate-400">{appt.date}</p>
                        <p className="text-[10px] text-slate-400">{appt.time}</p>
                      </td>
                      <td>
                        <span className="text-xs text-slate-500 dark:text-slate-400">{appt.type}</span>
                      </td>
                      <td><Badge label={appt.status} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </motion.div>

        {/* Right column */}
        <motion.div {...fade(0.34)} className="space-y-4">

          {/* Quick Actions */}
          <Card>
            <div className="flex items-center gap-2 mb-3">
              <Zap size={14} className="text-amber-500" />
              <h2 className="text-sm font-semibold text-slate-900 dark:text-white">Quick Actions</h2>
            </div>
            <div className="space-y-2">
              {QUICK_ACTIONS.map(action => {
                const Icon = action.icon;
                return (
                  <Link key={action.label} to={action.to}>
                    <div className={cn(
                      'btn-ripple flex items-center gap-2.5 w-full px-4 py-2.5 rounded-xl text-xs font-medium transition-all duration-150',
                      action.color
                    )}>
                      <Icon size={14} />
                      {action.label}
                    </div>
                  </Link>
                );
              })}
            </div>
          </Card>

          {/* Hospital Snapshot */}
          <Card>
            <h2 className="text-sm font-semibold text-slate-900 dark:text-white mb-3">Hospital Snapshot</h2>
            <div className="grid grid-cols-2 gap-3">
              {SNAPSHOT.map(({ label, value, icon: Icon, color }) => (
                <div key={label} className="bg-slate-50 dark:bg-slate-900/50 rounded-xl p-3">
                  <Icon size={14} className={cn(color, 'mb-1.5')} />
                  <p className="text-lg font-bold text-slate-900 dark:text-white leading-none">{value}</p>
                  <p className="text-[10px] text-slate-400 mt-1">{label}</p>
                </div>
              ))}
            </div>
          </Card>

          {/* Recent Activity */}
          <Card>
            <h2 className="text-sm font-semibold text-slate-900 dark:text-white mb-3">Activity Feed</h2>
            <div className="space-y-3">
              {ACTIVITY.map(item => (
                <div key={item.id} className="flex items-start gap-3">
                  <div className="flex flex-col items-center flex-shrink-0 mt-1">
                    <span className={cn('w-2 h-2 rounded-full flex-shrink-0', item.dot)} />
                    {item.id !== ACTIVITY.length && <div className="w-px h-5 bg-slate-200 dark:bg-slate-700 mt-1" />}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">{item.text}</p>
                    <p className="text-[10px] text-slate-400 mt-0.5">{item.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
