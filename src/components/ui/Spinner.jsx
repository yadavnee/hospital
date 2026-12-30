/**
 * Spinner.jsx — Loading spinner component
 *
 * @author Neeraj Yadav
 */

import { cn } from '../../utils/cn.js';

const sizes = {
  xs:  'w-3 h-3',
  sm:  'w-4 h-4',
  md:  'w-5 h-5',
  lg:  'w-6 h-6',
  xl:  'w-8 h-8',
};

export default function Spinner({ size = 'md', className = '' }) {
  return (
    <svg
      className={cn('animate-spin-smooth', sizes[size], className)}
      viewBox="0 0 24 24"
      fill="none"
      aria-label="Loading"
      role="status"
    >
      <circle
        cx="12" cy="12" r="10"
        stroke="currentColor" strokeWidth="3" strokeOpacity="0.25"
      />
      <path
        d="M12 2a10 10 0 0 1 10 10"
        stroke="currentColor" strokeWidth="3" strokeLinecap="round"
      />
    </svg>
  );
}
