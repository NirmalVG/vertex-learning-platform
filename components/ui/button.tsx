import { forwardRef, type ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

/*
 * Button variants from the Vertex Design System:
 *
 * Primary   — solid orange bg, white text        (Get Started)
 * Secondary — orange outline, orange text         (Explore Courses)
 * Tertiary  — no border, neutral text             (View Lesson)
 * Text      — primary-colored text + optional icon (Watch Video)
 *
 * Sizes: default (h-11 / 44px), sm (h-9 / 36px)
 */

export type ButtonVariant = "primary" | "secondary" | "tertiary" | "text";
export type ButtonSize = "default" | "sm";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-primary-500 text-white hover:bg-primary-400 active:bg-primary-500 disabled:bg-neutral-200 disabled:text-neutral-500",
  secondary:
    "border border-primary-500 text-primary-500 bg-transparent hover:bg-primary-100 active:bg-primary-200 disabled:border-neutral-300 disabled:text-neutral-500 disabled:bg-transparent",
  tertiary:
    "text-neutral-700 bg-transparent hover:bg-neutral-100 active:bg-neutral-200 disabled:text-neutral-300",
  text:
    "text-primary-500 bg-transparent hover:underline disabled:text-neutral-300 disabled:no-underline px-0",
};

const sizeStyles: Record<ButtonSize, string> = {
  default: "h-11 px-4 text-sm",
  sm: "h-9 px-3 text-xs",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "primary", size = "default", className, children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center gap-2 rounded-md font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-500 disabled:cursor-not-allowed cursor-pointer",
          variantStyles[variant],
          sizeStyles[size],
          className,
        )}
        {...props}
      >
        {children}
      </button>
    );
  },
);

Button.displayName = "Button";
