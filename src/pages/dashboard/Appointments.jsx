/**
 * Appointments.jsx — Appointment management page
 * Filter tabs: All / Scheduled / Completed / Cancelled
 * Clean table with patient, doctor, date/time, type, status
 *
 * @author Neeraj Yadav
 */

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, CalendarPlus } from 'lucide-react';

import Card   from '../../components/ui/Card.jsx';
import Badge  from '../../components/ui/Badge.jsx';
import Button from '../../components/ui/Button.jsx';
import { MOCK_APPOINTMENTS } from '../../utils/constants.js';

const STATUS_TABS = ['All', 'Scheduled', 'Completed', 'Cancelled'];

const TYPE_ICONS = {
  'Follow-up':    '🔄',
  'Consultation': '💬',
  'Check-up':     '🩺',
  'Emergency':    '🚨',
};

export default function Appointments() {
  const [search, setSearch] = useState('');
  const [tab, setTab]       = useState('All');

  const filtered = MOCK_APPOINTMENTS.filter(a => {
    const matchSearch = a.patient.toLowerCase().includes(search.toLowerCase()) ||
                        a.doctor.toLowerCase().includes(search.toLowerCase());
    const matchTab    = tab === 'All' || a.status === tab;
    return matchSearch && matchTab;
  });

  // Count by status for tab badges
  const counts = STATUS_TABS.reduce((acc, t) => {
    acc[t] = t === 'All'
      ? MOCK_APPOINTMENTS.length
      : MOCK_APPOINTMENTS.filter(a => a.status === t).length;
    return acc;
  }, {});

  return (
    <div className="space-y-5 max-w-[1400px]">

      {/* ── Header ──────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}
        className="page-header"
      >
        <div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white">Appointments</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">{MOCK_APPOINTMENTS.length} total appointments</p>
        </div>
        <Button leftIcon={<CalendarPlus size={14} />} size="md">
          Schedule Appointment
        </Button>
      </motion.div>

      {/* ── Filters ─────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.06, duration: 0.25 }}
      >
        <Card>
          <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
            {/* Search */}
            <div className="flex items-center gap-2 flex-1 bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 focus-within:border-primary-400 focus-within:bg-white dark:focus-within:bg-slate-900 transition-all">
              <Search size={14} className="text-slate-400 flex-shrink-0" />
              <input
                type="search"
                placeholder="Search by patient or doctor…"
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="bg-transparent text-sm text-slate-700 dark:text-slate-200 placeholder-slate-400 focus:outline-none w-full"
              />
            </div>
            {/* Status tabs */}
            <div className="flex gap-1 flex-shrink-0 flex-wrap">
              {STATUS_TABS.map(t => (
                <button
                  key={t}
                  onClick={() => setTab(t)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all inline-flex items-center gap-1.5 ${
                    tab === t
                      ? 'bg-primary-600 text-white'
                      : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  {t}
                  <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-semibold ${
                    tab === t
                      ? 'bg-white/20 text-white'
                      : 'bg-slate-200 dark:bg-slate-700 text-slate-500 dark:text-slate-400'
                  }`}>
                    {counts[t]}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </Card>
      </motion.div>

      {/* ── Table ───────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.12, duration: 0.25 }}
      >
        <Card padding={false}>
          <div className="overflow-x-auto">
            <table className="w-full data-table">
              <thead>
                <tr>
                  <th className="text-left">Patient</th>
                  <th className="text-left hidden sm:table-cell">Doctor</th>
                  <th className="text-left hidden md:table-cell">Date & Time</th>
                  <th className="text-left">Type</th>
                  <th className="text-left">Status</th>
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="text-center py-12 text-slate-400 text-sm">
                      No appointments match your filters.
                    </td>
                  </tr>
                ) : (
                  filtered.map(appt => (
                    <tr key={appt.id}>
                      <td>
                        <div className="flex items-center gap-2.5">
                          <div className="w-7 h-7 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-400 text-xs font-bold flex items-center justify-center flex-shrink-0">
                            {appt.patient.charAt(0)}
                          </div>
                          <div>
                            <p className="text-xs font-semibold text-slate-900 dark:text-white">{appt.patient}</p>
                            <p className="text-[10px] font-mono text-slate-400">{appt.id}</p>
                          </div>
                        </div>
                      </td>
                      <td className="hidden sm:table-cell text-xs text-slate-500 dark:text-slate-400">{appt.doctor}</td>
                      <td className="hidden md:table-cell">
                        <p className="text-xs text-slate-600 dark:text-slate-300">{appt.date}</p>
                        <p className="text-[10px] text-slate-400">{appt.time}</p>
                      </td>
                      <td>
                        <span className="inline-flex items-center gap-1 text-xs text-slate-600 dark:text-slate-300">
                          <span>{TYPE_ICONS[appt.type] || '📋'}</span>
                          {appt.type}
                        </span>
                      </td>
                      <td><Badge label={appt.status} /></td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </Card>
      </motion.div>
    </div>
  );
}
