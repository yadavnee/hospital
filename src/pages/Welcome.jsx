/**
 * Welcome.jsx — Landing / Welcome page
 * Clean hero with MediLink branding + CTA buttons
 *
 * @author Neeraj Yadav
 */

import { Link } from 'react-router-dom';
import { Activity, ArrowRight, Users, Calendar, FileBarChart } from 'lucide-react';

const STATS = [
  { label: 'Patients Managed',  value: '1,284+' },
  { label: 'Doctors on Staff',  value: '48' },
  { label: 'Daily Appointments', value: '120+' },
];

const FEATURES = [
  { icon: Users,        title: 'Patient Records',   desc: 'Complete medical history, conditions, and visit logs.' },
  { icon: Calendar,     title: 'Appointments',       desc: 'Schedule, track, and manage all consultations.' },
  { icon: FileBarChart, title: 'Reports & Analytics',desc: 'Insights and metrics to improve clinical outcomes.' },
];

export default function Welcome() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-900">
      {/* ── Navbar ─────────────────────────────────────────── */}
      <header className="border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 bg-primary-600 rounded-lg flex items-center justify-center">
              <Activity size={14} className="text-white" />
            </div>
            <span className="font-bold text-slate-900 dark:text-white text-sm tracking-tight">MediLink</span>
          </div>
          <div className="flex items-center gap-2">
            <Link
              to="/login"
              className="text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white px-3 py-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              Sign In
            </Link>
            <Link
              to="/register"
              className="btn-ripple inline-flex items-center gap-1.5 text-sm font-medium bg-primary-600 text-white px-3.5 py-1.5 rounded-lg hover:bg-primary-700 transition-colors"
            >
              Get Started
              <ArrowRight size={13} />
            </Link>
          </div>
        </div>
      </header>

      {/* ── Hero ──────────────────────────────────────────── */}
      <main className="flex-1 max-w-6xl mx-auto px-6 py-16 sm:py-24 w-full">
        <div className="text-center max-w-3xl mx-auto animate-fade-in">
          {/* Badge */}
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-50 dark:bg-primary-900/20 border border-primary-200 dark:border-primary-800 text-primary-600 dark:text-primary-400 text-xs font-medium mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-primary-500 pulse-dot" />
            B.Sc. Computer Science · College Project
          </span>

          <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 dark:text-white leading-tight mb-5 tracking-tight">
            Hospital & Clinic
            <br />
            <span className="text-primary-600">Management System</span>
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-lg leading-relaxed mb-10 max-w-xl mx-auto">
            A modern, streamlined platform to manage patients, doctors, appointments,
            and clinical reports — built for real-world healthcare workflows.
          </p>

          <div className="flex items-center justify-center gap-3 flex-wrap">
            <Link
              to="/login"
              className="btn-ripple inline-flex items-center gap-2 bg-primary-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-primary-700 transition-colors shadow-btn text-sm"
            >
              Sign in to Dashboard
              <ArrowRight size={15} />
            </Link>
            <Link
              to="/register"
              className="inline-flex items-center gap-2 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-medium px-6 py-3 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors text-sm shadow-card"
            >
              Create Account
            </Link>
          </div>
        </div>

        {/* ── Stats row ─────────────────────────────────────── */}
        <div className="mt-16 grid grid-cols-3 gap-4 max-w-lg mx-auto animate-slide-up delay-100">
          {STATS.map(({ label, value }) => (
            <div key={label} className="text-center">
              <p className="text-2xl font-bold text-slate-900 dark:text-white">{value}</p>
              <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">{label}</p>
            </div>
          ))}
        </div>

        {/* ── Features ──────────────────────────────────────── */}
        <div className="mt-20 grid sm:grid-cols-3 gap-5 animate-slide-up delay-200">
          {FEATURES.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-card p-5 shadow-card hover:-translate-y-0.5 hover:shadow-card-md transition-all duration-200"
            >
              <div className="w-9 h-9 bg-primary-50 dark:bg-primary-900/20 rounded-xl flex items-center justify-center mb-3">
                <Icon size={17} className="text-primary-600 dark:text-primary-400" />
              </div>
              <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-1">{title}</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </main>

      {/* ── Footer ───────────────────────────────────────── */}
      <footer className="border-t border-slate-200 dark:border-slate-800 py-5">
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Activity size={14} className="text-primary-600" />
            <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">MediLink</span>
          </div>
          <p className="text-xs text-slate-400">
            Developed by <span className="font-medium text-slate-600 dark:text-slate-300">Neeraj Yadav</span> · B.Sc. Computer Science
          </p>
        </div>
      </footer>
    </div>
  );
}
