import { cn } from "@/lib/utils";

/*
 * Progress Bar from the Vertex Design System:
 *
 * Track in neutral-200, fill in primary-500.
 * Shows percentage label to the right.
 */

export interface ProgressBarProps {
  /** Progress value from 0 to 100 */
  value: number;
  /** Additional class names for the outer wrapper */
  className?: string;
  /** Whether to show the percentage label */
  showLabel?: boolean;
}

export function ProgressBar({
  value,
  className,
  showLabel = true,
}: ProgressBarProps) {
  const clamped = Math.max(0, Math.min(100, value));

  return (
    <div className={cn("flex items-center gap-3", className)}>
      <div className="relative h-2 flex-1 overflow-hidden rounded-full bg-neutral-200">
        <div
          className="absolute inset-y-0 left-0 rounded-full bg-primary-500 transition-all duration-300"
          style={{ width: `${clamped}%` }}
          role="progressbar"
          aria-valuenow={clamped}
          aria-valuemin={0}
          aria-valuemax={100}
        />
      </div>
      {showLabel && (
        <span className="text-sm font-medium text-neutral-700 tabular-nums">
          {Math.round(clamped)}% complete
        </span>
      )}
    </div>
  );
}
