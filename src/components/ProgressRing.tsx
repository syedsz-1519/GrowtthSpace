interface ProgressRingProps {
  percent: number;
  size?: number;
  strokeWidth?: number;
  label?: string;
  sublabel?: string;
  trackClassName?: string;
  indicatorClassName?: string;
  textClassName?: string;
}

export function ProgressRing({
  percent,
  size = 56,
  strokeWidth = 5,
  label,
  sublabel,
  trackClassName = 'text-surface-container-high',
  indicatorClassName = 'text-primary-container',
  textClassName = 'text-xs font-bold text-on-surface',
}: ProgressRingProps) {
  const clamped = Math.max(0, Math.min(100, percent));
  const radius = (size - strokeWidth * 2) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (clamped / 100) * circumference;

  return (
    <div
      className="relative shrink-0 flex items-center justify-center"
      style={{ width: size, height: size }}
    >
      <svg className="w-full h-full -rotate-90" viewBox={`0 0 ${size} ${size}`}>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          className={trackClassName}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className={`${indicatorClassName} transition-all duration-500`}
        />
      </svg>
      <div className="absolute flex flex-col items-center justify-center leading-tight">
        <span className={`tabular-nums ${textClassName}`}>
          {label ?? `${clamped}%`}
        </span>
        {sublabel && (
          <span className="text-[10px] font-semibold text-secondary">{sublabel}</span>
        )}
      </div>
    </div>
  );
}
