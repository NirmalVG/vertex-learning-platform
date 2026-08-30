import { Circle, CheckCircle2, Disc, Lock } from "lucide-react";
import { cn } from "@/lib/utils";

/*
 * Status Indicators from the Vertex Design System:
 *
 * in-progress  — half-filled circle, neutral text
 * completed    — green check circle
 * now-playing  — filled orange/red disc
 * locked       — lock icon, muted text
 */

export type StatusVariant = "in-progress" | "completed" | "now-playing" | "locked";

export interface StatusIndicatorProps {
  variant: StatusVariant;
  label?: string;
  className?: string;
}

const config: Record<
  StatusVariant,
  { icon: typeof Circle; iconClass: string; labelClass: string; defaultLabel: string }
> = {
  "in-progress": {
    icon: Circle,
    iconClass: "text-primary-500 fill-primary-500/30",
    labelClass: "text-neutral-700",
    defaultLabel: "In Progress",
  },
  completed: {
    icon: CheckCircle2,
    iconClass: "text-green-600 fill-green-100",
    labelClass: "text-neutral-700",
    defaultLabel: "Completed",
  },
  "now-playing": {
    icon: Disc,
    iconClass: "text-primary-500 fill-primary-500",
    labelClass: "text-neutral-700",
    defaultLabel: "Now Playing",
  },
  locked: {
    icon: Lock,
    iconClass: "text-neutral-500",
    labelClass: "text-neutral-500",
    defaultLabel: "Locked",
  },
};

export function StatusIndicator({
  variant,
  label,
  className,
}: StatusIndicatorProps) {
  const { icon: IconComp, iconClass, labelClass, defaultLabel } =
    config[variant];

  return (
    <span className={cn("inline-flex items-center gap-1.5 text-sm", className)}>
      <IconComp size={16} strokeWidth={2} className={cn("shrink-0", iconClass)} />
      <span className={labelClass}>{label ?? defaultLabel}</span>
    </span>
  );
}
