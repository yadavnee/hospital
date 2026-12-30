/**
 * ThemeToggle.jsx — Dark/Light mode toggle button
 *
 * @author Neeraj Yadav
 */

import { Sun, Moon } from 'lucide-react';
import { useTheme }  from '../../context/ThemeContext.jsx';

export default function ThemeToggle({ className = '' }) {
  const { isDark, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      aria-label="Toggle theme"
      className={`
        relative inline-flex items-center justify-center w-8 h-8 rounded-lg
        text-slate-500 dark:text-slate-400
        hover:bg-slate-100 dark:hover:bg-slate-700
        transition-all duration-200
        focus:outline-none
        ${className}
      `}
    >
      <span className="sr-only">Toggle theme</span>
      {isDark
        ? <Sun size={16} className="transition-all duration-200" />
        : <Moon size={16} className="transition-all duration-200" />
      }
    </button>
  );
}
