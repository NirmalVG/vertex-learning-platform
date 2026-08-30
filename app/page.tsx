import Link from "next/link";
import {
  ArrowRight,
  Star,
  BarChart3,
  Clock,
  FileText,
  Search,
} from "lucide-react";
import { WavePattern } from "@/components/wave-pattern";

/*
 * Static course data for the homepage.
 * Will be replaced by Sanity queries once the CMS is wired up.
 */
const COURSES = [
  {
    title: "Next.js for Production",
    description:
      "Build scalable, high-performance web applications with Next.js.",
    level: "Intermediate",
    duration: "18h 24m",
    moduleCount: 12,
    icon: "N",
    iconBg: "bg-neutral-900",
    iconText: "text-white",
    href: "/courses/nextjs-for-production",
  },
  {
    title: "Docker Essentials",
    description:
      "Containerize applications and streamline your development workflow.",
    level: "Beginner",
    duration: "10h 12m",
    moduleCount: 8,
    icon: "🐳",
    iconBg: "bg-blue-100",
    iconText: "text-neutral-900",
    href: "/courses/docker-essentials",
  },
  {
    title: "TypeScript Deep Dive",
    description:
      "Go beyond the basics and write safer, more expressive code.",
    level: "Intermediate",
    duration: "14h 36m",
    moduleCount: 10,
    icon: "TS",
    iconBg: "bg-blue-600",
    iconText: "text-white",
    href: "/courses/typescript-deep-dive",
  },
] as const;

export default function Home() {
  return (
    <main className="flex flex-1 flex-col bg-primary-50">
      {/* ═══════ Hero Section ═══════ */}
      <section className="flex flex-col items-center px-4 pt-16 pb-12 text-center sm:pt-24 sm:pb-16">
        {/* Badge */}
        <span className="mb-6 inline-flex items-center rounded-full border border-primary-500 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary-500">
          Intelligent Learning
        </span>

        {/* Heading */}
        <h1 className="max-w-xl font-display text-4xl leading-tight text-neutral-900 sm:text-5xl sm:leading-tight">
          Search your learning
          <br />
          in plain English.
        </h1>

        {/* Subtitle */}
        <p className="mt-5 max-w-md text-base leading-relaxed text-neutral-500 sm:text-lg">
          Vertex understands what you want to learn and finds the exact lessons
          across all your courses.
        </p>

        {/* CTA */}
        <Link
          href="/courses"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary-500 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-primary-600"
        >
          Explore Courses
          <ArrowRight size={16} strokeWidth={2} />
        </Link>
      </section>

      {/* ═══════ Search Bar ═══════ */}
      <section className="mx-auto w-full max-w-2xl px-4 pb-16">
        <div className="relative">
          <Search
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500"
            size={20}
            strokeWidth={2}
          />
          <input
            type="search"
            placeholder="Ask anything about your learning..."
            className="h-13 w-full rounded-xl border border-neutral-200 bg-white pl-12 pr-16 text-sm text-neutral-900 shadow-sm placeholder:text-neutral-500 focus:border-primary-400 focus:outline-none"
            readOnly
          />
          <kbd className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-0.5 rounded-md border border-neutral-200 bg-neutral-50 px-2 py-1 text-xs text-neutral-500">
            ⌘ K
          </kbd>
        </div>
      </section>

      {/* ═══════ All Courses ═══════ */}
      <section className="mx-auto w-full max-w-6xl px-4 pb-16 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="mb-8 flex items-center justify-between">
          <h2 className="text-xl font-bold text-neutral-900">All Courses</h2>
          <Link
            href="/courses"
            className="inline-flex items-center gap-1 text-sm font-medium text-primary-500 transition-colors hover:text-primary-600"
          >
            View all courses
            <ArrowRight size={14} strokeWidth={2} />
          </Link>
        </div>

        {/* Course grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {COURSES.map((course) => (
            <Link
              key={course.title}
              href={course.href}
              className="group flex flex-col rounded-xl border border-neutral-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
            >
              {/* Icon */}
              <div
                className={`mb-4 flex h-14 w-14 items-center justify-center rounded-lg text-lg font-bold ${course.iconBg} ${course.iconText}`}
              >
                {course.icon}
              </div>

              {/* Title */}
              <h3 className="text-base font-semibold text-neutral-900 group-hover:text-primary-500 transition-colors">
                {course.title}
              </h3>

              {/* Description */}
              <p className="mt-1.5 text-sm leading-relaxed text-neutral-500">
                {course.description}
              </p>

              {/* Meta row */}
              <div className="mt-auto flex flex-wrap items-center gap-4 pt-5 text-xs text-neutral-500">
                <span className="flex items-center gap-1">
                  <BarChart3 size={12} strokeWidth={2} />
                  {course.level}
                </span>
                <span className="flex items-center gap-1">
                  <Clock size={12} strokeWidth={2} />
                  {course.duration}
                </span>
                <span className="flex items-center gap-1">
                  <FileText size={12} strokeWidth={2} />
                  {course.moduleCount} modules
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ═══════ Footer Banner ═══════ */}
      <section className="mt-auto flex flex-col items-center">
        <div className="flex items-center gap-2 pb-8 text-sm text-neutral-700">
          <Star size={18} strokeWidth={1.5} className="text-primary-400" />
          New courses and lessons added every week.
        </div>
        <WavePattern className="h-32 w-full sm:h-48" />
      </section>
    </main>
  );
}
