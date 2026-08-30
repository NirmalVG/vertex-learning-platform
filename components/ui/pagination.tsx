import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

/*
 * Pagination from the Vertex Design System:
 *
 * Page numbers with prev / next arrows.
 * Active page highlighted with primary-500 bg.
 * Ellipsis ("…") for gaps.
 */

export interface PaginationProps {
  /** Current active page (1-indexed) */
  currentPage: number;
  /** Total number of pages */
  totalPages: number;
  /** Called when a page is clicked */
  onPageChange?: (page: number) => void;
  className?: string;
}

/**
 * Build the list of page numbers (and ellipses) to display.
 * Always shows first, last, and a window around current page.
 */
function getPageNumbers(current: number, total: number): (number | "ellipsis")[] {
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }

  const pages: (number | "ellipsis")[] = [1];

  if (current > 3) pages.push("ellipsis");

  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);

  for (let i = start; i <= end; i++) {
    pages.push(i);
  }

  if (current < total - 2) pages.push("ellipsis");

  pages.push(total);
  return pages;
}

export function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  className,
}: PaginationProps) {
  const pages = getPageNumbers(currentPage, totalPages);

  const baseBtn =
    "inline-flex h-9 w-9 items-center justify-center rounded-md text-sm font-medium transition-colors";

  return (
    <nav aria-label="Pagination" className={cn("flex items-center gap-1", className)}>
      {/* Previous */}
      <button
        className={cn(baseBtn, "text-neutral-700 hover:bg-neutral-100 disabled:text-neutral-300 disabled:hover:bg-transparent cursor-pointer disabled:cursor-not-allowed")}
        disabled={currentPage <= 1}
        onClick={() => onPageChange?.(currentPage - 1)}
        aria-label="Previous page"
      >
        <ChevronLeft size={16} strokeWidth={2} />
      </button>

      {/* Page numbers */}
      {pages.map((page, idx) =>
        page === "ellipsis" ? (
          <span
            key={`ellipsis-${idx}`}
            className={cn(baseBtn, "pointer-events-none text-neutral-500")}
          >
            …
          </span>
        ) : (
          <button
            key={page}
            className={cn(
              baseBtn,
              "cursor-pointer",
              page === currentPage
                ? "bg-primary-500 text-white"
                : "text-neutral-700 hover:bg-neutral-100",
            )}
            onClick={() => onPageChange?.(page)}
            aria-current={page === currentPage ? "page" : undefined}
          >
            {page}
          </button>
        ),
      )}

      {/* Next */}
      <button
        className={cn(baseBtn, "text-neutral-700 hover:bg-neutral-100 disabled:text-neutral-300 disabled:hover:bg-transparent cursor-pointer disabled:cursor-not-allowed")}
        disabled={currentPage >= totalPages}
        onClick={() => onPageChange?.(currentPage + 1)}
        aria-label="Next page"
      >
        <ChevronRight size={16} strokeWidth={2} />
      </button>
    </nav>
  );
}
