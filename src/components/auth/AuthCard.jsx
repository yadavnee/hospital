/**
 * AuthCard.jsx — Split-panel authentication layout
 * Left: brand panel (dark, MediLink branding)
 * Right: form area (white/clean)
 * Inspired by Clerk's auth UI
 *
 * @author Neeraj Yadav
 */

import { Activity, Shield, Users, BarChart3 } from 'lucide-react';

const FEATURES = [
  { icon: Shield,   text: 'Secure role-based access control' },
  { icon: Users,    text: 'Manage patients, doctors & staff' },
  { icon: BarChart3,text: 'Real-time analytics & reports' },
];

export default function AuthCard({ children, title, subtitle, footer }) {
  return (
    <div className="min-h-screen flex">
      {/* ── Left Brand Panel ─────────────────────────────── */}
      <div className="hidden lg:flex lg:w-[44%] xl:w-[42%] flex-col justify-between p-10 auth-panel-brand relative overflow-hidden">
        {/* Subtle dot grid pattern */}
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />
        {/* Accent glow */}
        <div
          aria-hidden="true"
          className="absolute -top-32 -left-32 w-72 h-72 rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(37,99,235,0.35) 0%, transparent 70%)' }}
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-24 -right-24 w-64 h-64 rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(20,184,166,0.2) 0%, transparent 70%)' }}
        />

        {/* Logo */}
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-9 h-9 bg-primary-600 rounded-xl flex items-center justify-center shadow-btn">
              <Activity size={18} className="text-white" />
            </div>
            <span className="text-xl font-bold text-white tracking-tight">MediLink</span>
          </div>
          <p className="text-slate-400 text-sm ml-12">Hospital & Clinic Management</p>
        </div>

        {/* Center content */}
        <div className="relative z-10 space-y-8">
          <div>
            <h2 className="text-3xl font-bold text-white leading-tight mb-3">
              Modern Healthcare<br />
              <span className="text-primary-400">Management System</span>
            </h2>
            <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
              A comprehensive platform for managing patients, appointments,
              and clinical workflows — all in one place.
            </p>
          </div>

          <div className="space-y-3">
            {FEATURES.map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-3">
                <div className="w-7 h-7 rounded-lg bg-white/10 flex items-center justify-center flex-shrink-0">
                  <Icon size={13} className="text-primary-300" />
                </div>
                <span className="text-sm text-slate-300">{text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="relative z-10">
          <p className="text-xs text-slate-500">
            B.Sc. Computer Science Project · Neeraj Yadav
          </p>
        </div>
      </div>

      {/* ── Right Form Panel ──────────────────────────────── */}
      <div className="flex-1 flex flex-col items-center justify-center p-6 sm:p-10 bg-slate-50 dark:bg-slate-900">
        {/* Mobile logo */}
        <div className="lg:hidden flex items-center gap-2.5 mb-8">
          <div className="w-8 h-8 bg-primary-600 rounded-xl flex items-center justify-center">
            <Activity size={15} className="text-white" />
          </div>
          <span className="text-lg font-bold text-slate-900 dark:text-white">MediLink</span>
        </div>

        {/* Form card */}
        <div className="w-full max-w-[400px] animate-scale-in">
          <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-card-md p-8">
            {/* Title block */}
            <div className="mb-6">
              <h1 className="text-xl font-bold text-slate-900 dark:text-white leading-tight">
                {title}
              </h1>
              {subtitle && (
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                  {subtitle}
                </p>
              )}
            </div>

            {children}
          </div>

          {/* Footer note */}
          {footer && (
            <p className="text-center text-xs text-slate-400 dark:text-slate-500 mt-4">
              {footer}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
