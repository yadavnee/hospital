/**
 * About.jsx — Project & developer information
 * Developer card, project info, tech stack, feature list
 *
 * @author Neeraj Yadav
 */

import { motion } from 'framer-motion';
import {
  Activity, Code2, GraduationCap, Github, Globe,
  Users, Calendar, FileBarChart, Shield, Stethoscope,
  CheckCircle, ExternalLink
} from 'lucide-react';

import Card from '../../components/ui/Card.jsx';

const TECH_STACK = [
  { label: 'React 18',           color: 'bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400' },
  { label: 'Vite',               color: 'bg-violet-100 text-violet-700 dark:bg-violet-900/20 dark:text-violet-400' },
  { label: 'TailwindCSS',        color: 'bg-teal-100 text-teal-700 dark:bg-teal-900/20 dark:text-teal-400' },
  { label: 'Framer Motion',      color: 'bg-pink-100 text-pink-700 dark:bg-pink-900/20 dark:text-pink-400' },
  { label: 'React Router v6',    color: 'bg-rose-100 text-rose-700 dark:bg-rose-900/20 dark:text-rose-400' },
  { label: 'Lucide React',       color: 'bg-amber-100 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400' },
  { label: 'Context API',        color: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400' },
  { label: 'localStorage Auth',  color: 'bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-300' },
];

const FEATURES = [
  { icon: Shield,      text: 'Role-based access control (Admin, Doctor, Receptionist, Patient)' },
  { icon: Users,       text: 'Complete patient records management with search & filtering' },
  { icon: Stethoscope, text: 'Doctor profiles with specialty, experience, and availability' },
  { icon: Calendar,    text: 'Appointment scheduling and status tracking' },
  { icon: FileBarChart,text: 'Reports and analytics dashboard' },
  { icon: Activity,    text: 'Real-time dashboard with hospital snapshot' },
];

export default function About() {
  return (
    <div className="space-y-5 max-w-3xl">

      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}>
        <h1 className="text-xl font-bold text-slate-900 dark:text-white">About</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">Project information and developer details</p>
      </motion.div>

      {/* ── Developer card ────────────────────────────────── */}
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.06, duration: 0.25 }}>
        <Card>
          <div className="flex flex-col sm:flex-row gap-5 items-start">
            {/* Avatar */}
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary-500 to-violet-600 flex items-center justify-center text-white font-bold text-2xl flex-shrink-0 shadow-card-md">
              NY
            </div>
            <div className="flex-1">
              <div className="flex items-start justify-between gap-3 flex-wrap">
                <div>
                  <h2 className="text-lg font-bold text-slate-900 dark:text-white">Neeraj Yadav</h2>
                  <div className="flex items-center gap-2 mt-1">
                    <GraduationCap size={14} className="text-primary-500 flex-shrink-0" />
                    <p className="text-sm text-slate-500 dark:text-slate-400">B.Sc. Computer Science</p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 border border-primary-200 dark:border-primary-800 px-2.5 py-1 rounded-full">
                  <Code2 size={11} />
                  Developer
                </span>
              </div>

              <div className="mt-4 grid sm:grid-cols-2 gap-3">
                <div className="bg-slate-50 dark:bg-slate-900/50 rounded-xl p-3">
                  <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-1">Course &amp; College</p>
                  <p className="text-sm font-medium text-slate-800 dark:text-white">B.Sc. Computer Science · TCSC Mumbai</p>
                </div>
                <div className="bg-slate-50 dark:bg-slate-900/50 rounded-xl p-3">
                  <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-1">Contact Phone</p>
                  <p className="text-sm font-medium text-slate-800 dark:text-white">+91 84460 64681</p>
                </div>
                <div className="bg-slate-50 dark:bg-slate-900/50 rounded-xl p-3">
                  <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-1">Year &amp; Email</p>
                  <p className="text-sm font-medium text-slate-800 dark:text-white">2024–2027 · neerajjyadavv11@gmail.com</p>
                </div>
                <div className="bg-slate-50 dark:bg-slate-900/50 rounded-xl p-3">
                  <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-1">Status</p>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 pulse-dot" />
                    <p className="text-sm font-medium text-emerald-600 dark:text-emerald-400">Active / Complete</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </motion.div>

      {/* ── Project info ──────────────────────────────────── */}
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.12, duration: 0.25 }}>
        <Card>
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 bg-primary-600 rounded-xl flex items-center justify-center shadow-btn">
              <Activity size={18} className="text-white" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white">MediLink</h2>
              <p className="text-xs text-slate-400">Hospital & Clinic Management System</p>
            </div>
          </div>

          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-5">
            MediLink is a comprehensive hospital and clinic management system designed to digitize
            and streamline healthcare workflows. Built as a college final project, it demonstrates
            full-stack frontend development skills including React component architecture, state
            management, routing, authentication, and modern UI design.
          </p>

          <div>
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-3">Tech Stack</p>
            <div className="flex flex-wrap gap-2">
              {TECH_STACK.map(({ label, color }) => (
                <span key={label} className={`text-xs font-medium px-2.5 py-1 rounded-full ${color}`}>
                  {label}
                </span>
              ))}
            </div>
          </div>
        </Card>
      </motion.div>

      {/* ── Features ──────────────────────────────────────── */}
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.18, duration: 0.25 }}>
        <Card>
          <h2 className="text-sm font-semibold text-slate-900 dark:text-white mb-4">Key Features</h2>
          <div className="space-y-3">
            {FEATURES.map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-lg bg-primary-50 dark:bg-primary-900/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Icon size={12} className="text-primary-600 dark:text-primary-400" />
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
        </Card>
      </motion.div>

      {/* ── Version info ──────────────────────────────────── */}
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.24, duration: 0.25 }}>
        <Card variant="flat">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5">
                <CheckCircle size={13} className="text-emerald-500" />
                <span className="text-xs text-slate-600 dark:text-slate-300 font-medium">v1.0.0 — Stable</span>
              </div>
              <span className="text-slate-300 dark:text-slate-600">·</span>
              <span className="text-xs text-slate-400">Last updated: July 2026</span>
            </div>
            <div className="flex items-center gap-3">
              <a href="https://github.com/yadavnee/hospital" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 transition-colors">
                <Github size={13} />
                Source Code
                <ExternalLink size={10} />
              </a>
              <a href="https://yadavnee.github.io/hospital-cl/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 transition-colors">
                <Globe size={13} />
                Live Demo
                <ExternalLink size={10} />
              </a>
            </div>
          </div>
        </Card>
      </motion.div>
    </div>
  );
}
