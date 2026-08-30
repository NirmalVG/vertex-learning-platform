import { cn } from "@/lib/utils";

/*
 * Badge variants from the Vertex Design System:
 *
 * video   — solid orange bg, white text   (VIDEO)
 * lesson  — orange outline, orange text   (LESSON)
 * popular — orange text, no bg/border     (POPULAR)
 */

export type BadgeVariant = "video" | "lesson" | "popular";

export interface BadgeProps {
  variant?: BadgeVariant;
  className?: string;
  children: React.ReactNode;
}

const variantStyles: Record<BadgeVariant, string> = {
  video: "bg-primary-500 text-white",
  lesson: "border border-primary-500 text-primary-500",
  popular: "text-primary-500",
};

export function Badge({ variant = "video", className, children }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded px-2 py-0.5 text-xs font-semibold uppercase tracking-wider",
        variantStyles[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}
