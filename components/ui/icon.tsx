import { type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export interface IconProps {
  /** A Lucide icon component */
  icon: LucideIcon;
  /** Size in pixels — defaults to 24 (the 24×24 grid from the spec) */
  size?: number;
  /** Additional class names */
  className?: string;
  /** Accessible label; if omitted the icon is treated as decorative */
  label?: string;
}

export function Icon({ icon: LucideIcon, size = 24, className, label }: IconProps) {
  return (
    <LucideIcon
      width={size}
      height={size}
      strokeWidth={2}
      className={cn("shrink-0", className)}
      aria-hidden={label ? undefined : true}
      aria-label={label}
    />
  );
}
