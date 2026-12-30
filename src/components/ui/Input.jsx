/**
 * Input.jsx — Reusable form input component
 * Features: label, left/right icons, error state, helper text
 *
 * @author Neeraj Yadav
 */

import { forwardRef } from 'react';
import { cn } from '../../utils/cn.js';

const Input = forwardRef(function Input(
  {
    label,
    id,
    name,
    type = 'text',
    placeholder,
    value,
    onChange,
    error,
    helper,
    required = false,
    disabled = false,
    leftIcon = null,
    rightElement = null,
    className = '',
    inputClassName = '',
    autoComplete,
    ...props
  },
  ref
) {
  const inputId = id || name;

  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      {label && (
        <label
          htmlFor={inputId}
          className="text-sm font-medium text-slate-700 dark:text-slate-300 flex items-center gap-1"
        >
          {label}
          {required && <span className="text-rose-500 leading-none">*</span>}
        </label>
      )}

      <div className="relative flex items-center">
        {leftIcon && (
          <span className="absolute left-3 text-slate-400 dark:text-slate-500 pointer-events-none flex-shrink-0 z-10">
            {leftIcon}
          </span>
        )}

        <input
          ref={ref}
          id={inputId}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          disabled={disabled}
          placeholder={placeholder}
          autoComplete={autoComplete}
          aria-invalid={!!error}
          aria-describedby={error ? `${inputId}-error` : helper ? `${inputId}-helper` : undefined}
          className={cn(
            'input-base w-full',
            leftIcon  && 'pl-9',
            rightElement && 'pr-10',
            error     && 'error',
            disabled  && 'opacity-50 cursor-not-allowed bg-slate-50 dark:bg-slate-900/50',
            'dark:bg-slate-800 dark:border-slate-700 dark:text-slate-100 dark:placeholder-slate-500',
            inputClassName
          )}
          {...props}
        />

        {rightElement && (
          <span className="absolute right-3 flex items-center">
            {rightElement}
          </span>
        )}
      </div>

      {error && (
        <p
          id={`${inputId}-error`}
          role="alert"
          className="text-xs text-rose-500 flex items-center gap-1 animate-fade-in"
        >
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
            <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
          </svg>
          {error}
        </p>
      )}

      {helper && !error && (
        <p id={`${inputId}-helper`} className="text-xs text-slate-400 dark:text-slate-500">
          {helper}
        </p>
      )}
    </div>
  );
});

export default Input;
