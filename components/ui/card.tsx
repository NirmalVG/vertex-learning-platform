import Image from "next/image";
import Link from "next/link";
import { Play, Clock, BookOpen, FileText, ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

/*
 * Card components from the Vertex Design System:
 *
 * Card             — base wrapper (border, radius, shadow, white bg)
 * CourseCard        — icon/image, title, description, level, duration, modules
 * LessonVideoCard  — VIDEO badge, title, description, lesson #, duration, timestamp link
 * LessonCard       — LESSON badge, title, description, module, view-lesson link
 * ResourceCard     — title, description, file type, file size
 */

/* ── Base Card ── */

export interface CardProps {
  className?: string;
  children: React.ReactNode;
}

export function Card({ className, children }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-md border border-neutral-200 bg-white shadow-sm overflow-hidden",
        className,
      )}
    >
      {children}
    </div>
  );
}

/* ── Course Card ── */

export interface CourseCardProps {
  title: string;
  description: string;
  level?: string;
  duration?: string;
  moduleCount?: number;
  icon?: string;
  href?: string;
  className?: string;
}

export function CourseCard({
  title,
  description,
  level,
  duration,
  moduleCount,
  icon,
  href = "#",
  className,
}: CourseCardProps) {
  return (
    <Card className={cn("flex gap-4 p-4", className)}>
      {/* Icon / image */}
      {icon && (
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-neutral-900 text-xl text-white">
          {icon}
        </div>
      )}

      <div className="flex flex-col gap-1 min-w-0">
        <Link href={href} className="font-semibold text-neutral-900 hover:text-primary-500 transition-colors truncate">
          {title}
        </Link>
        <p className="text-sm text-neutral-500 line-clamp-2">{description}</p>

        {/* Meta row */}
        <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-neutral-500">
          {level && (
            <span className="flex items-center gap-1">
              <BookOpen size={12} strokeWidth={2} />
              {level}
            </span>
          )}
          {duration && (
            <span className="flex items-center gap-1">
              <Clock size={12} strokeWidth={2} />
              {duration}
            </span>
          )}
          {moduleCount !== undefined && (
            <span className="flex items-center gap-1">
              <FileText size={12} strokeWidth={2} />
              {moduleCount} modules
            </span>
          )}
        </div>
      </div>
    </Card>
  );
}

/* ── Lesson Video Card ── */

export interface LessonVideoCardProps {
  title: string;
  description: string;
  lessonLabel?: string;
  duration?: string;
  timestamp?: string;
  href?: string;
  className?: string;
}

export function LessonVideoCard({
  title,
  description,
  lessonLabel,
  duration,
  timestamp,
  href = "#",
  className,
}: LessonVideoCardProps) {
  return (
    <Card className={cn("p-4", className)}>
      <Badge variant="video" className="mb-2">
        VIDEO
      </Badge>
      <Link href={href} className="block font-semibold text-neutral-900 hover:text-primary-500 transition-colors">
        {title}
      </Link>
      <p className="mt-1 text-sm text-neutral-500 line-clamp-2">{description}</p>

      <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-neutral-500">
        {lessonLabel && <span>{lessonLabel}</span>}
        {duration && (
          <span className="flex items-center gap-1">
            <Clock size={12} strokeWidth={2} />
            {duration}
          </span>
        )}
      </div>

      {timestamp && (
        <Link
          href={href}
          className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-primary-500 hover:underline"
        >
          <Play size={14} strokeWidth={2} />
          Watch from {timestamp}
        </Link>
      )}
    </Card>
  );
}

/* ── Lesson Card ── */

export interface LessonCardProps {
  title: string;
  description: string;
  moduleLabel?: string;
  href?: string;
  className?: string;
}

export function LessonCard({
  title,
  description,
  moduleLabel,
  href = "#",
  className,
}: LessonCardProps) {
  return (
    <Card className={cn("p-4", className)}>
      <Badge variant="lesson" className="mb-2">
        LESSON
      </Badge>
      <Link href={href} className="block font-semibold text-neutral-900 hover:text-primary-500 transition-colors">
        {title}
      </Link>
      <p className="mt-1 text-sm text-neutral-500 line-clamp-2">{description}</p>

      {moduleLabel && (
        <p className="mt-2 text-xs text-neutral-500">{moduleLabel}</p>
      )}

      <Link
        href={href}
        className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-primary-500 hover:underline"
      >
        View lesson
        <ExternalLink size={14} strokeWidth={2} />
      </Link>
    </Card>
  );
}

/* ── Resource Card ── */

export interface ResourceCardProps {
  title: string;
  description: string;
  fileType?: string;
  fileSize?: string;
  href?: string;
  className?: string;
}

export function ResourceCard({
  title,
  description,
  fileType,
  fileSize,
  href = "#",
  className,
}: ResourceCardProps) {
  return (
    <Card className={cn("flex items-start gap-4 p-4", className)}>
      <div className="flex flex-col gap-1 min-w-0">
        <Link href={href} className="font-semibold text-neutral-900 hover:text-primary-500 transition-colors">
          {title}
        </Link>
        <p className="text-sm text-neutral-500 line-clamp-2">{description}</p>

        {(fileType || fileSize) && (
          <div className="mt-2 flex items-center gap-2 text-xs text-neutral-500">
            {fileType && <span>{fileType}</span>}
            {fileType && fileSize && <span>·</span>}
            {fileSize && <span>{fileSize}</span>}
          </div>
        )}
      </div>

      <ExternalLink
        size={16}
        strokeWidth={2}
        className="mt-1 shrink-0 text-primary-500"
      />
    </Card>
  );
}
