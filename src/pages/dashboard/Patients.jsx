/**
 * Patients.jsx — Patient management page
 * Search, filter by status, table with avatar initials, pagination
 *
 * @author Neeraj Yadav
 */

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, UserPlus, Filter, ChevronLeft, ChevronRight } from 'lucide-react';

import Card   from '../../components/ui/Card.jsx';
import Badge  from '../../components/ui/Badge.jsx';
import Button from '../../components/ui/Button.jsx';
import { MOCK_PATIENTS } from '../../utils/constants.js';

const STATUS_FILTERS = ['All', 'Active', 'Discharged', 'Critical'];
const AVATAR_COLORS = [
  'bg-primary-100 text-primary-700 dark:bg-primary-900/40 dark:text-primary-300',
  'bg-teal-100 text-teal-700 dark:bg-teal-900/40 dark:text-teal-300',
  'bg-violet-100 text-violet-700 dark:bg-violet-900/40 dark:text-violet-300',
  'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300',
];

const PAGE_SIZE = 6;

export default function Patients() {
  const [search, setSearch]   = useState('');
  const [status, setStatus]   = useState('All');
  const [page, setPage]       = useState(1);

  const filtered = MOCK_PATIENTS.filter(p => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) ||
                        p.id.toLowerCase().includes(search.toLowerCase()) ||
                        p.condition.toLowerCase().includes(search.toLowerCase());
    const matchStatus = status === 'All' || p.status === status;
    return matchSearch && matchStatus;
  });

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paginated  = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  function getAvatarColor(name) {
    const idx = name.charCodeAt(0) % AVATAR_COLORS.length;
    return AVATAR_COLORS[idx];
  }

  return (
    <div className="space-y-5 max-w-[1400px]">

      {/* ── Header ──────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}
        className="page-header"
      >
        <div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white">Patients</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
            {MOCK_PATIENTS.length} total records
          </p>
        </div>
        <Button leftIcon={<UserPlus size={14} />} size="md">
          Add Patient
        </Button>
      </motion.div>

      {/* ── Filters ─────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.06, duration: 0.25 }}
      >
        <Card>
          <div className="flex flex-col sm:flex-row gap-3">
            {/* Search */}
            <div className="flex items-center gap-2 flex-1 bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 focus-within:border-primary-400 focus-within:bg-white dark:focus-within:bg-slate-900 transition-all">
              <Search size={14} className="text-slate-400 flex-shrink-0" />
              <input
                type="search"
                placeholder="Search by name, ID, or condition…"
                value={search}
                onChange={e => { setSearch(e.target.value); setPage(1); }}
                className="bg-transparent text-sm text-slate-700 dark:text-slate-200 placeholder-slate-400 focus:outline-none w-full"
              />
            </div>
            {/* Status filter */}
            <div className="flex items-center gap-1.5 flex-shrink-0">
              <Filter size={13} className="text-slate-400" />
              <div className="flex gap-1">
                {STATUS_FILTERS.map(s => (
                  <button
                    key={s}
                    onClick={() => { setStatus(s); setPage(1); }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                      status === s
                        ? 'bg-primary-600 text-white'
                        : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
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
                  <th className="text-left hidden sm:table-cell">ID</th>
                  <th className="text-left hidden md:table-cell">Age / Gender</th>
                  <th className="text-left hidden lg:table-cell">Blood</th>
                  <th className="text-left">Condition</th>
                  <th className="text-left hidden md:table-cell">Last Visit</th>
                  <th className="text-left">Status</th>
                </tr>
              </thead>
              <tbody>
                {paginated.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="text-center py-12 text-slate-400 dark:text-slate-500 text-sm">
                      No patients found matching your criteria.
                    </td>
                  </tr>
                ) : (
                  paginated.map(patient => (
                    <tr key={patient.id}>
                      <td>
                        <div className="flex items-center gap-3">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${getAvatarColor(patient.name)}`}>
                            {patient.name.split(' ').map(n => n[0]).slice(0,2).join('')}
                          </div>
                          <div>
                            <p className="text-xs font-semibold text-slate-900 dark:text-white">{patient.name}</p>
                            <p className="text-[10px] text-slate-400">{patient.phone}</p>
                          </div>
                        </div>
                      </td>
                      <td className="hidden sm:table-cell text-xs text-slate-400 font-mono">{patient.id}</td>
                      <td className="hidden md:table-cell text-xs text-slate-500 dark:text-slate-400">
                        {patient.age}y · {patient.gender}
                      </td>
                      <td className="hidden lg:table-cell">
                        <span className="text-xs font-semibold text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-700 px-2 py-0.5 rounded-lg">
                          {patient.blood}
                        </span>
                      </td>
                      <td className="text-xs text-slate-600 dark:text-slate-300">{patient.condition}</td>
                      <td className="hidden md:table-cell text-xs text-slate-400">{patient.lastVisit}</td>
                      <td><Badge label={patient.status} /></td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between px-5 py-3 border-t border-slate-100 dark:border-slate-700">
              <p className="text-xs text-slate-400">
                Showing {(page-1)*PAGE_SIZE+1}–{Math.min(page*PAGE_SIZE, filtered.length)} of {filtered.length}
              </p>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => setPage(p => Math.max(1, p-1))}
                  disabled={page === 1}
                  className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 disabled:opacity-40 transition-colors"
                >
                  <ChevronLeft size={14} />
                </button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(n => (
                  <button
                    key={n}
                    onClick={() => setPage(n)}
                    className={`w-7 h-7 rounded-lg text-xs font-medium transition-colors ${
                      n === page
                        ? 'bg-primary-600 text-white'
                        : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700'
                    }`}
                  >
                    {n}
                  </button>
                ))}
                <button
                  onClick={() => setPage(p => Math.min(totalPages, p+1))}
                  disabled={page === totalPages}
                  className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 disabled:opacity-40 transition-colors"
                >
                  <ChevronRight size={14} />
                </button>
              </div>
            </div>
          )}
        </Card>
      </motion.div>
    </div>
  );
}
