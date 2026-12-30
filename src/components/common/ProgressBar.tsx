interface ProgressBarProps {
  /** Number of topics introduced / completed in current pass */
  value: number;
  max: number;
  tone?: 'brand' | 'success' | 'cyan' | 'neutral';
  size?: 'sm' | 'md';
  label?: string;
}

const TONE_CLASS: Record<NonNullable<ProgressBarProps['tone']>, string> = {
  brand: 'bg-[#2563EB]',
  success: 'bg-[#16A34A]',
  cyan: 'bg-[#06B6D4]',
  neutral: 'bg-slate-400 dark:bg-slate-600',
};

export function ProgressBar({
  value,
  max,
  tone = 'brand',
  size = 'sm',
  label,
}: ProgressBarProps) {
  const safeMax = max > 0 ? max : 1;
  const clamped = Math.max(0, Math.min(value, safeMax));
  const percent = Math.round((clamped / safeMax) * 100);
  const heightClass = size === 'sm' ? 'h-1.5' : 'h-2.5';

  return (
    <div
      className={`w-full overflow-hidden rounded-full bg-surface-muted ${heightClass}`}
      role="progressbar"
      aria-valuenow={clamped}
      aria-valuemin={0}
      aria-valuemax={safeMax}
      aria-label={label ?? `${clamped} of ${safeMax}`}
    >
      <div
        className={`h-full rounded-full transition-all duration-300 ease-out ${TONE_CLASS[tone]}`}
        style={{ width: `${percent}%` }}
      />
    </div>
  );
}
