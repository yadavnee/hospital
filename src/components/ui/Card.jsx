/**
 * Card.jsx — Reusable card container
 * Variants: default, flat, bordered, elevated
 *
 * @author Neeraj Yadav
 */

import { cn } from '../../utils/cn.js';

export default function Card({
  children,
  className = '',
  padding = true,
  variant = 'default',
  hover = false,
  onClick,
}) {
  const variants = {
    default:  'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-card',
    flat:     'bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700',
    bordered: 'bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700',
    elevated: 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-card-md',
  };

  return (
    <div
      onClick={onClick}
      className={cn(
        'rounded-card transition-all duration-200',
        variants[variant] || variants.default,
        padding && 'p-5',
        hover && 'hover:-translate-y-0.5 hover:shadow-card-lg cursor-pointer',
        onClick && 'cursor-pointer',
        className
      )}
    >
      {children}
    </div>
  );
}
