/**
 * cn.js — Utility to merge Tailwind classes conditionally
 * Combines clsx + tailwind-merge for conflict-free class names.
 *
 * @author Neeraj Yadav
 */

import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}
