/**
 * Reports.jsx — Reports & analytics page
 * Summary metric cards, reports table with download action
 *
 * @author Neeraj Yadav
 */

import { motion } from 'framer-motion';
import { FileBarChart, Download, TrendingUp, Users, AlertTriangle, CheckCircle } from 'lucide-react';

import Card  from '../../components/ui/Card.jsx';
import Badge from '../../components/ui/Badge.jsx';

const METRICS = [
  { label: 'Total Appointments',    value: '247', change: '+18%', icon: CheckCircle,  iconBg: 'bg-teal-50 dark:bg-teal-900/20',    iconColor: 'text-teal-600 dark:text-teal-400' },
  { label: 'New Patients (July)',   value: '84',  change: '+12%', icon: Users,        iconBg: 'bg-primary-50 dark:bg-primary-900/20', iconColor: 'text-primary-600 dark:text-primary-400' },
  { label: 'Critical Cases',        value: '3',   change: '–',    icon: AlertTriangle,iconBg: 'bg-rose-50 dark:bg-rose-900/20',     iconColor: 'text-rose-500 dark:text-rose-400' },
  { label: 'Revenue (July)',        value: '₹4.2L',change: '+9%', icon: TrendingUp,   iconBg: 'bg-violet-50 dark:bg-violet-900/20', iconColor: 'text-violet-600 dark:text-violet-400' },
];

const REPORTS = [
  { id: 'R001', title: 'Monthly Patient Summary — July 2026',  date: '2026-07-31', type: 'Patient',       status: 'Completed', size: '1.2 MB' },
  { id: 'R002', title: 'Appointment Analytics — Q2 2026',     date: '2026-07-28', type: 'Appointments',   status: 'Completed', size: '890 KB' },
  { id: 'R003', title: 'Doctor Performance Report — July',    date: '2026-07-25', type: 'Staff',         status: 'Completed', size: '645 KB' },
  { id: 'R004', title: 'Emergency Cases Log — July 2026',     date: '2026-07-20', type: 'Emergency',     status: 'Completed', size: '310 KB' },
  { id: 'R005', title: 'Financial Summary — July 2026',       date: '2026-07-15', type: 'Finance',       status: 'Pending',   size: '—' },
  { id: 'R006', title: 'Bed Occupancy Report — Week 30',      date: '2026-07-10', type: 'Operations',    status: 'Completed', size: '220 KB' },
];

const TYPE_COLORS = {
  Patient:      'bg-primary-50 text-primary-700 dark:bg-primary-900/20 dark:text-primary-400',
  Appointments: 'bg-teal-50 text-teal-700 dark:bg-teal-900/20 dark:text-teal-400',
  Staff:        'bg-violet-50 text-violet-700 dark:bg-violet-900/20 dark:text-violet-400',
  Emergency:    'bg-rose-50 text-rose-700 dark:bg-rose-900/20 dark:text-rose-400',
  Finance:      'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400',
  Operations:   'bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-300',
};

export default function Reports() {
  return (
    <div className="space-y-5 max-w-[1400px]">

      {/* ── Header ──────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}
        className="page-header"
      >
        <div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white">Reports</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">Analytics and generated documents</p>
        </div>
        <button className="inline-flex items-center gap-2 text-xs font-medium text-slate-600 dark:text-slate-300 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-3 py-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors shadow-card">
          <FileBarChart size={13} />
          Generate Report
        </button>
      </motion.div>

      {/* ── Metrics ─────────────────────────────────────── */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        {METRICS.map((m, i) => {
          const Icon = m.icon;
          return (
            <motion.div
              key={m.label}
              initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 + 0.05, duration: 0.25 }}
            >
              <Card>
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center mb-3 ${m.iconBg}`}>
                  <Icon size={17} className={m.iconColor} />
                </div>
                <p className="text-2xl font-bold text-slate-900 dark:text-white leading-none">{m.value}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{m.label}</p>
                {m.change !== '–' && (
                  <p className="text-xs text-emerald-600 dark:text-emerald-400 font-medium mt-1">{m.change} this month</p>
                )}
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* ── Reports list ────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.28, duration: 0.25 }}
      >
        <Card padding={false}>
          <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-700">
            <h2 className="text-sm font-semibold text-slate-900 dark:text-white">Generated Reports</h2>
            <p className="text-xs text-slate-400 mt-0.5">{REPORTS.length} documents available</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full data-table">
              <thead>
                <tr>
                  <th className="text-left">Report</th>
                  <th className="text-left hidden sm:table-cell">Type</th>
                  <th className="text-left hidden md:table-cell">Generated</th>
                  <th className="text-left hidden lg:table-cell">Size</th>
                  <th className="text-left">Status</th>
                  <th className="text-left">Action</th>
                </tr>
              </thead>
              <tbody>
                {REPORTS.map(report => (
                  <tr key={report.id}>
                    <td>
                      <div className="flex items-center gap-2.5">
                        <div className="w-7 h-7 rounded-lg bg-slate-100 dark:bg-slate-700 flex items-center justify-center flex-shrink-0">
                          <FileBarChart size={13} className="text-slate-500" />
                        </div>
                        <div>
                          <p className="text-xs font-medium text-slate-800 dark:text-white max-w-[200px] truncate">{report.title}</p>
                          <p className="text-[10px] font-mono text-slate-400">{report.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="hidden sm:table-cell">
                      <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${TYPE_COLORS[report.type] || ''}`}>
                        {report.type}
                      </span>
                    </td>
                    <td className="hidden md:table-cell text-xs text-slate-400">{report.date}</td>
                    <td className="hidden lg:table-cell text-xs text-slate-400">{report.size}</td>
                    <td><Badge label={report.status} /></td>
                    <td>
                      <button
                        disabled={report.status === 'Pending'}
                        className="inline-flex items-center gap-1 text-xs text-primary-600 dark:text-primary-400 hover:underline disabled:opacity-40 disabled:cursor-not-allowed"
                      >
                        <Download size={12} />
                        Download
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </motion.div>
    </div>
  );
}
