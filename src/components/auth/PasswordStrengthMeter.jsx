/**
 * PasswordStrengthMeter.jsx — Visual password strength indicator
 * 4 segments, labeled: Weak / Fair / Good / Strong
 *
 * @author Neeraj Yadav
 */

const SEGMENTS = [
  { label: 'Weak',   color: 'bg-rose-500' },
  { label: 'Fair',   color: 'bg-amber-500' },
  { label: 'Good',   color: 'bg-teal-500' },
  { label: 'Strong', color: 'bg-emerald-500' },
];

export default function PasswordStrengthMeter({ strength = 0 }) {
  const segment = SEGMENTS[strength - 1] || SEGMENTS[0];
  const label   = strength > 0 ? segment.label : '';

  return (
    <div className="mt-2">
      <div className="flex gap-1">
        {SEGMENTS.map((s, i) => (
          <div
            key={s.label}
            className={`flex-1 h-1 rounded-full transition-all duration-300 ${
              i < strength ? s.color : 'bg-slate-200 dark:bg-slate-700'
            }`}
          />
        ))}
      </div>
      {label && (
        <p className={`text-xs font-medium mt-1 ${
          strength === 1 ? 'text-rose-500' :
          strength === 2 ? 'text-amber-500' :
          strength === 3 ? 'text-teal-500' :
          'text-emerald-500'
        }`}>
          {label} password
        </p>
      )}
    </div>
  );
}
