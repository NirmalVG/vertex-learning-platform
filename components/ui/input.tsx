import { forwardRef, type InputHTMLAttributes, type SelectHTMLAttributes } from "react";
import { Search, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

/*
 * Input components from the Vertex Design System:
 *
 * SearchInput — text input with search icon and ⌘K shortcut hint
 * Select      — select dropdown with chevron
 *
 * Field specs: Height 44px, Radius 12px, Border 1px neutral-200,
 *              Padding 0 16px, Focus border primary-400
 */

/* ── Shared field styles ── */
const fieldStyles =
  "h-11 w-full rounded-md border border-neutral-200 bg-white px-4 text-sm text-neutral-900 placeholder:text-neutral-500 transition-colors focus:border-primary-400 focus:outline-none disabled:cursor-not-allowed disabled:bg-neutral-50 disabled:text-neutral-500";

/* ── SearchInput ── */

export interface SearchInputProps extends InputHTMLAttributes<HTMLInputElement> {
  /** Show the ⌘K keyboard shortcut hint */
  showShortcut?: boolean;
}

export const SearchInput = forwardRef<HTMLInputElement, SearchInputProps>(
  ({ className, showShortcut = true, ...props }, ref) => {
    return (
      <div className={cn("relative", className)}>
        <Search
          className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500"
          size={16}
          strokeWidth={2}
        />
        <input
          ref={ref}
          type="search"
          className={cn(fieldStyles, "pl-9", showShortcut && "pr-14")}
          placeholder="Search anything..."
          {...props}
        />
        {showShortcut && (
          <kbd className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-0.5 rounded border border-neutral-200 bg-neutral-50 px-1.5 py-0.5 text-xs text-neutral-500">
            ⌘ K
          </kbd>
        )}
      </div>
    );
  },
);

SearchInput.displayName = "SearchInput";

/* ── TextInput ── */

export interface TextInputProps extends InputHTMLAttributes<HTMLInputElement> {}

export const TextInput = forwardRef<HTMLInputElement, TextInputProps>(
  ({ className, ...props }, ref) => {
    return <input ref={ref} className={cn(fieldStyles, className)} {...props} />;
  },
);

TextInput.displayName = "TextInput";

/* ── Select ── */

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  children: React.ReactNode;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <div className={cn("relative", className)}>
        <select
          ref={ref}
          className={cn(fieldStyles, "appearance-none pr-10 cursor-pointer")}
          {...props}
        >
          {children}
        </select>
        <ChevronDown
          className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-neutral-500"
          size={16}
          strokeWidth={2}
        />
      </div>
    );
  },
);

Select.displayName = "Select";
