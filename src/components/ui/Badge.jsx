/**
 * Badge.jsx — Status badge component
 * Status-aware color mapping, dot variant, pill shape
 *
 * @author Neeraj Yadav
 */

import { cn } from '../../utils/cn.js';

const STATUS_CONFIG = {
  // Patient statuses
  Active:     { dot: 'bg-emerald-500', text: 'text-emerald-700 dark:text-emerald-400', bg: 'bg-emerald-50 dark:bg-emerald-900/20 border-emerald-200 dark:border-emerald-800' },
  Discharged: { dot: 'bg-slate-400',   text: 'text-slate-600 dark:text-slate-400',     bg: 'bg-slate-100 dark:bg-slate-700/50 border-slate-200 dark:border-slate-600' },
  Critical:   { dot: 'bg-rose-500',    text: 'text-rose-700 dark:text-rose-400',       bg: 'bg-rose-50 dark:bg-rose-900/20 border-rose-200 dark:border-rose-800' },
  // Appointment statuses
  Scheduled:  { dot: 'bg-primary-500', text: 'text-primary-700 dark:text-primary-400', bg: 'bg-primary-50 dark:bg-primary-900/20 border-primary-200 dark:border-primary-800' },
  Completed:  { dot: 'bg-teal-500',    text: 'text-teal-700 dark:text-teal-400',       bg: 'bg-teal-50 dark:bg-teal-900/20 border-teal-200 dark:border-teal-800' },
  Cancelled:  { dot: 'bg-rose-500',    text: 'text-rose-600 dark:text-rose-400',       bg: 'bg-rose-50 dark:bg-rose-900/20 border-rose-200 dark:border-rose-800' },
  // Doctor availability
  Available:  { dot: 'bg-emerald-500', text: 'text-emerald-700 dark:text-emerald-400', bg: 'bg-emerald-50 dark:bg-emerald-900/20 border-emerald-200 dark:border-emerald-800' },
  Busy:       { dot: 'bg-amber-500',   text: 'text-amber-700 dark:text-amber-400',     bg: 'bg-amber-50 dark:bg-amber-900/20 border-amber-200 dark:border-amber-800' },
  'On Leave': { dot: 'bg-slate-400',   text: 'text-slate-600 dark:text-slate-400',     bg: 'bg-slate-100 dark:bg-slate-700/50 border-slate-200 dark:border-slate-600' },
  // Generic
  Pending:    { dot: 'bg-amber-500',   text: 'text-amber-700 dark:text-amber-400',     bg: 'bg-amber-50 dark:bg-amber-900/20 border-amber-200 dark:border-amber-800' },
  Inactive:   { dot: 'bg-slate-400',   text: 'text-slate-600 dark:text-slate-400',     bg: 'bg-slate-100 dark:bg-slate-700/50 border-slate-200 dark:border-slate-600' },
};

// Fallback colors for unknown statuses
const FALLBACK = {
  dot: 'bg-slate-400',
  text: 'text-slate-600 dark:text-slate-300',
  bg: 'bg-slate-100 dark:bg-slate-700 border-slate-200 dark:border-slate-600',
};

export default function Badge({ label, showDot = true, className = '' }) {
  const config = STATUS_CONFIG[label] || FALLBACK;

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium border',
        config.bg,
        config.text,
        className
      )}
    >
      {showDot && (
        <span className={cn('status-dot w-1.5 h-1.5', config.dot)} aria-hidden="true" />
      )}
      {label}
    </span>
  );
}
