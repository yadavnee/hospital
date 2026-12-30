/**
 * Select.jsx — Reusable select/dropdown component
 *
 * @author Neeraj Yadav
 */

import { forwardRef } from 'react';
import { cn } from '../../utils/cn.js';

const Select = forwardRef(function Select(
  { label, options = [], error, className, id, required, placeholder, ...props },
  ref
) {
  const selectId = id || label?.toLowerCase().replace(/\s+/g, '-');
  return (
    <div className="w-full">
      {label && (
        <label htmlFor={selectId} className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
          {label}
          {required && <span className="text-red-500 ml-0.5">*</span>}
        </label>
      )}
      <select
        ref={ref}
        id={selectId}
        className={cn(
          'block w-full rounded-xl border bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100',
          'text-sm px-4 py-2.5 transition-all duration-150',
          'focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent',
          error
            ? 'border-red-400'
            : 'border-slate-300 dark:border-slate-600 hover:border-slate-400',
          className
        )}
        {...props}
      >
        {placeholder && <option value="">{placeholder}</option>}
        {options.map(opt => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      {error && (
        <p className="mt-1.5 text-xs text-red-600 dark:text-red-400">{error}</p>
      )}
    </div>
  );
});

export default Select;
