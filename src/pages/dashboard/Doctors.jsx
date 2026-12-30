/**
 * Doctors.jsx — Doctor management page
 * Grid of doctor cards with availability, specialty, experience
 *
 * @author Neeraj Yadav
 */

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, UserPlus, Stethoscope } from 'lucide-react';

import Card   from '../../components/ui/Card.jsx';
import Badge  from '../../components/ui/Badge.jsx';
import Button from '../../components/ui/Button.jsx';
import { MOCK_DOCTORS, DEPARTMENTS } from '../../utils/constants.js';

const AVATAR_PALETTES = [
  'bg-primary-100 text-primary-700 dark:bg-primary-900/40 dark:text-primary-300',
  'bg-teal-100 text-teal-700 dark:bg-teal-900/40 dark:text-teal-300',
  'bg-violet-100 text-violet-700 dark:bg-violet-900/40 dark:text-violet-300',
  'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300',
  'bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300',
  'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300',
];

function getAvatar(name) {
  return name.split(' ').filter(Boolean).map(n => n[0]).slice(0, 2).join('').toUpperCase();
}

export default function Doctors() {
  const [search, setSearch]   = useState('');
  const [dept, setDept]       = useState('All Departments');

  const filtered = MOCK_DOCTORS.filter(d => {
    const matchSearch = d.name.toLowerCase().includes(search.toLowerCase()) ||
                        d.specialty.toLowerCase().includes(search.toLowerCase());
    const matchDept = dept === 'All Departments' || d.specialty === dept;
    return matchSearch && matchDept;
  });

  return (
    <div className="space-y-5 max-w-[1400px]">

      {/* ── Header ──────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}
        className="page-header"
      >
        <div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white">Doctors</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">{MOCK_DOCTORS.length} medical staff members</p>
        </div>
        <Button leftIcon={<UserPlus size={14} />} size="md">
          Add Doctor
        </Button>
      </motion.div>

      {/* ── Filters ─────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.06, duration: 0.25 }}
      >
        <Card>
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="flex items-center gap-2 flex-1 bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 focus-within:border-primary-400 focus-within:bg-white dark:focus-within:bg-slate-900 transition-all">
              <Search size={14} className="text-slate-400 flex-shrink-0" />
              <input
                type="search"
                placeholder="Search by name or specialty…"
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="bg-transparent text-sm text-slate-700 dark:text-slate-200 placeholder-slate-400 focus:outline-none w-full"
              />
            </div>
            <div className="relative flex-shrink-0">
              <select
                value={dept}
                onChange={e => setDept(e.target.value)}
                className="input-base appearance-none pr-8 text-sm dark:bg-slate-800 dark:border-slate-700 dark:text-slate-100"
              >
                {DEPARTMENTS.map(d => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>
          </div>
        </Card>
      </motion.div>

      {/* ── Doctor cards grid ────────────────────────────── */}
      {filtered.length === 0 ? (
        <Card>
          <div className="flex flex-col items-center py-12 text-slate-400">
            <Stethoscope size={32} className="mb-3 opacity-40" />
            <p className="text-sm">No doctors found.</p>
          </div>
        </Card>
      ) : (
        <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((doctor, i) => {
            const palette = AVATAR_PALETTES[i % AVATAR_PALETTES.length];
            return (
              <motion.div
                key={doctor.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 + 0.1, duration: 0.25 }}
              >
                <Card hover className="h-full">
                  {/* Top: avatar + name + availability */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-11 h-11 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 ${palette}`}>
                        {getAvatar(doctor.name)}
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-slate-900 dark:text-white leading-tight">{doctor.name}</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{doctor.specialty}</p>
                      </div>
                    </div>
                    <Badge label={doctor.availability} />
                  </div>

                  {/* Qualification */}
                  <p className="text-xs text-slate-400 dark:text-slate-500 mb-4 leading-relaxed">
                    {doctor.qualification}
                  </p>

                  {/* Stats row */}
                  <div className="flex items-center gap-4 pt-3 border-t border-slate-100 dark:border-slate-700">
                    <div>
                      <p className="text-base font-bold text-slate-900 dark:text-white">{doctor.experience}y</p>
                      <p className="text-[10px] text-slate-400">Experience</p>
                    </div>
                    <div className="h-8 w-px bg-slate-200 dark:bg-slate-700" />
                    <div>
                      <p className="text-base font-bold text-slate-900 dark:text-white">{doctor.patients}</p>
                      <p className="text-[10px] text-slate-400">Patients</p>
                    </div>
                    <div className="h-8 w-px bg-slate-200 dark:bg-slate-700" />
                    <div>
                      <p className="text-[10px] font-mono text-slate-400">{doctor.id}</p>
                      <p className="text-[10px] text-slate-400">Doctor ID</p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}
