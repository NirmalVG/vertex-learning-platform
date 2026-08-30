import Link from "next/link";
import { Bell, Menu } from "lucide-react";
import {
  SignInButton,
  SignUpButton,
  Show,
  UserButton,
} from "@clerk/nextjs";

/**
 * Site-wide navigation bar.
 *
 * Matches the design reference: logo on the left, nav links in the center-left,
 * notification bell and user avatar on the right.
 */
export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-neutral-200 bg-white">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* ── Left: Logo ── */}
        <Link href="/" className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-md bg-primary-500 text-sm font-bold text-white">
            V
          </span>
          <span className="text-lg font-bold text-neutral-900">Vertex</span>
        </Link>

        {/* ── Center: Nav links (hidden on mobile) ── */}
        <div className="hidden items-center gap-6 sm:flex">
          <Link
            href="/courses"
            className="text-sm font-medium text-neutral-700 transition-colors hover:text-neutral-900"
          >
            Courses
          </Link>
          <Link
            href="/my-learning"
            className="text-sm font-medium text-neutral-700 transition-colors hover:text-neutral-900"
          >
            My Learning
          </Link>
        </div>

        {/* ── Right: Actions ── */}
        <div className="flex items-center gap-4">
          {/* Bell */}
          <button
            type="button"
            className="relative rounded-full p-2 text-neutral-500 transition-colors hover:bg-neutral-100 hover:text-neutral-700"
            aria-label="Notifications"
          >
            <Bell size={20} strokeWidth={1.5} />
          </button>

          {/* Auth controls */}
          <Show when="signed-out">
            <SignInButton>
              <button
                type="button"
                className="rounded-md px-3 py-1.5 text-sm font-medium text-neutral-700 transition-colors hover:bg-neutral-100 hover:text-neutral-900"
              >
                Sign in
              </button>
            </SignInButton>
            <SignUpButton>
              <button
                type="button"
                className="rounded-md bg-primary-500 px-3 py-1.5 text-sm font-medium text-white transition-colors hover:bg-primary-600"
              >
                Sign up
              </button>
            </SignUpButton>
          </Show>
          <Show when="signed-in">
            <UserButton />
          </Show>

          {/* Mobile hamburger (visible only on small screens) */}
          <button
            type="button"
            className="rounded-md p-2 text-neutral-500 sm:hidden"
            aria-label="Open menu"
          >
            <Menu size={20} strokeWidth={2} />
          </button>
        </div>
      </nav>
    </header>
  );
}
