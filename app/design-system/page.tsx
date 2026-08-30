"use client";

import { useState } from "react";
import {
  Search,
  BookOpen,
  Play,
  Users,
  Settings,
  Home,
  Bell,
  Heart,
  Star,
  Layers,
  BarChart3,
  Zap,
  Globe,
  Lock,
  Eye,
  Filter,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SearchInput, Select } from "@/components/ui/input";
import { ProgressBar } from "@/components/ui/progress-bar";
import { StatusIndicator } from "@/components/ui/status-indicator";
import {
  Card,
  CourseCard,
  LessonVideoCard,
  LessonCard,
  ResourceCard,
} from "@/components/ui/card";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Pagination } from "@/components/ui/pagination";
import { Icon } from "@/components/ui/icon";

/* ── Section wrapper ── */
function Section({
  number,
  title,
  children,
}: {
  number: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="border-t border-neutral-200 pt-10 pb-6">
      <div className="mb-6 flex items-baseline gap-3">
        <span className="text-xs font-semibold uppercase tracking-wider text-primary-500">
          {number}
        </span>
        <h2 className="text-lg font-semibold text-neutral-900">{title}</h2>
      </div>
      {children}
    </section>
  );
}

/* ── Color swatch ── */
function Swatch({ name, hex }: { name: string; hex: string }) {
  return (
    <div className="flex flex-col items-center gap-2">
      <div
        className="h-16 w-full rounded-md border border-neutral-200"
        style={{ backgroundColor: hex }}
      />
      <span className="text-xs font-medium text-neutral-700">{name}</span>
      <span className="text-xs text-neutral-500">{hex}</span>
    </div>
  );
}

/* ── Radius demo ── */
function RadiusSwatch({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col items-center gap-2">
      <div
        className="h-16 w-16 border-2 border-neutral-300 bg-neutral-50"
        style={{ borderRadius: value }}
      />
      <span className="text-xs font-medium text-neutral-700">{label}</span>
      <span className="text-xs text-neutral-500">{value}</span>
    </div>
  );
}

/* ── Shadow demo ── */
function ShadowSwatch({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col items-center gap-2">
      <div
        className="h-16 w-24 rounded-md border border-neutral-100 bg-white"
        style={{ boxShadow: value }}
      />
      <span className="text-xs font-medium text-neutral-700">{label}</span>
    </div>
  );
}

export default function DesignSystemPage() {
  const [currentPage, setCurrentPage] = useState(1);

  return (
    <div className="min-h-screen bg-white">
      <div className="mx-auto max-w-6xl px-6 py-12">
        {/* Header */}
        <header className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary-500 text-white font-bold text-lg">
              V
            </div>
            <span className="text-xl font-semibold text-neutral-900">Vertex</span>
          </div>
          <h1 className="font-display text-5xl font-bold leading-tight text-neutral-900">
            Design System
          </h1>
          <p className="mt-4 max-w-lg text-base text-neutral-500">
            A unified design language for Vertex learning platform. Clean, modern
            and focused on clarity, consistency and intuitive learning
            experiences.
          </p>
          <p className="mt-3 text-xs text-neutral-500">
            VERSION 1.0 · {new Date().toLocaleDateString("en-US", { month: "long", year: "numeric" }).toUpperCase()}
          </p>
        </header>

        {/* 01 — Colors */}
        <Section number="01" title="COLORS">
          <h3 className="mb-3 text-sm font-semibold text-neutral-700">Primary</h3>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-5 mb-8">
            <Swatch name="Primary 500" hex="#F97316" />
            <Swatch name="Primary 400" hex="#FB923C" />
            <Swatch name="Primary 300" hex="#FDBA74" />
            <Swatch name="Primary 200" hex="#FED7AA" />
            <Swatch name="Primary 100" hex="#FFEDD5" />
          </div>

          <h3 className="mb-3 text-sm font-semibold text-neutral-700">Neutral</h3>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-8">
            <Swatch name="Neutral 900" hex="#0F172A" />
            <Swatch name="Neutral 700" hex="#334155" />
            <Swatch name="Neutral 500" hex="#64748B" />
            <Swatch name="Neutral 300" hex="#CBD5E1" />
            <Swatch name="Neutral 200" hex="#E2E8F0" />
            <Swatch name="Neutral 100" hex="#F1F5F9" />
            <Swatch name="Neutral 50" hex="#FAFAFC" />
            <Swatch name="White" hex="#FFFFFF" />
          </div>
        </Section>

        {/* 02 — Typography */}
        <Section number="02" title="TYPOGRAPHY">
          <div className="grid gap-8 md:grid-cols-2">
            <div>
              <p className="font-display text-7xl font-bold text-neutral-900">Ag</p>
              <p className="mt-2 text-xl font-display font-bold text-neutral-900">
                Playfair Display
              </p>
              <p className="text-sm text-neutral-500">
                Elegant · Readable · Timeless
              </p>
            </div>
            <div>
              <p className="font-sans text-7xl font-bold text-neutral-900">Ag</p>
              <p className="mt-2 text-xl font-semibold text-neutral-900">Inter</p>
              <p className="text-sm text-neutral-500">
                Clean · Modern · Highly legible
              </p>
            </div>
          </div>
        </Section>

        {/* 03 — Type Scale */}
        <Section number="03" title="TYPE SCALE">
          <div className="space-y-4">
            <div className="grid grid-cols-[1fr_auto_auto] items-baseline gap-x-6 border-b border-neutral-100 pb-3">
              <span className="font-display text-[48px] leading-[56px] font-bold text-neutral-900">
                Display 1
              </span>
              <span className="text-xs text-neutral-500">48 / 56</span>
              <span className="text-xs text-neutral-500">Page titles</span>
            </div>
            <div className="grid grid-cols-[1fr_auto_auto] items-baseline gap-x-6 border-b border-neutral-100 pb-3">
              <span className="font-display text-4xl leading-[44px] font-bold text-neutral-900">
                Display 2
              </span>
              <span className="text-xs text-neutral-500">36 / 44</span>
              <span className="text-xs text-neutral-500">Section titles</span>
            </div>
            <div className="grid grid-cols-[1fr_auto_auto] items-baseline gap-x-6 border-b border-neutral-100 pb-3">
              <span className="text-[28px] leading-9 font-semibold text-neutral-900">
                Heading 1
              </span>
              <span className="text-xs text-neutral-500">28 / 36</span>
              <span className="text-xs text-neutral-500">Card titles</span>
            </div>
            <div className="grid grid-cols-[1fr_auto_auto] items-baseline gap-x-6 border-b border-neutral-100 pb-3">
              <span className="text-[22px] leading-[30px] font-semibold text-neutral-900">
                Heading 2
              </span>
              <span className="text-xs text-neutral-500">22 / 30</span>
              <span className="text-xs text-neutral-500">Sub section</span>
            </div>
            <div className="grid grid-cols-[1fr_auto_auto] items-baseline gap-x-6 border-b border-neutral-100 pb-3">
              <span className="text-lg leading-[26px] font-medium text-neutral-900">
                Heading 3
              </span>
              <span className="text-xs text-neutral-500">18 / 26</span>
              <span className="text-xs text-neutral-500">Small titles</span>
            </div>
            <div className="grid grid-cols-[1fr_auto_auto] items-baseline gap-x-6 border-b border-neutral-100 pb-3">
              <span className="text-base leading-6 text-neutral-900">
                Body Large
              </span>
              <span className="text-xs text-neutral-500">16 / 24</span>
              <span className="text-xs text-neutral-500">Body copy</span>
            </div>
            <div className="grid grid-cols-[1fr_auto_auto] items-baseline gap-x-6 border-b border-neutral-100 pb-3">
              <span className="text-sm leading-5 text-neutral-900">Body</span>
              <span className="text-xs text-neutral-500">14 / 20</span>
              <span className="text-xs text-neutral-500">Supporting text</span>
            </div>
            <div className="grid grid-cols-[1fr_auto_auto] items-baseline gap-x-6">
              <span className="text-xs leading-4 text-neutral-900">Small</span>
              <span className="text-xs text-neutral-500">12 / 16</span>
              <span className="text-xs text-neutral-500">Captions, meta</span>
            </div>
          </div>
        </Section>

        {/* 04 — Spacing System */}
        <Section number="04" title="SPACING SYSTEM">
          <p className="mb-4 text-sm text-neutral-500">Base unit: 4px</p>
          <div className="flex flex-wrap items-end gap-4">
            {[4, 8, 12, 16, 24, 32, 40, 48, 64].map((size) => (
              <div key={size} className="flex flex-col items-center gap-2">
                <div
                  className="rounded bg-primary-200 border border-primary-300"
                  style={{ width: size, height: size }}
                />
                <span className="text-xs font-medium text-neutral-700">{size}</span>
                <span className="text-xs text-neutral-500">
                  ({size / 4 < 1 ? `${size}px` : `${size / 4}rem`})
                </span>
              </div>
            ))}
          </div>
        </Section>

        {/* 05 — Radius & Shadows */}
        <Section number="05" title="RADIUS & SHADOWS">
          <h3 className="mb-3 text-sm font-semibold text-neutral-700">Radius</h3>
          <div className="flex flex-wrap gap-6 mb-8">
            <RadiusSwatch label="4px" value="4px" />
            <RadiusSwatch label="8px" value="8px" />
            <RadiusSwatch label="12px" value="12px" />
            <RadiusSwatch label="16px" value="16px" />
            <RadiusSwatch label="24px" value="24px" />
            <RadiusSwatch label="Full" value="9999px" />
          </div>

          <h3 className="mb-3 text-sm font-semibold text-neutral-700">Shadows</h3>
          <div className="flex flex-wrap gap-6">
            <ShadowSwatch
              label="Sm"
              value="0 1px 2px 0 rgba(15,23,42,0.05)"
            />
            <ShadowSwatch
              label="Md"
              value="0 4px 12px -4px rgba(15,23,42,0.08)"
            />
            <ShadowSwatch
              label="Lg"
              value="0 12px 24px -4px rgba(15,23,42,0.10)"
            />
            <ShadowSwatch
              label="Xl"
              value="0 15px 40px -8px rgba(15,23,42,0.12)"
            />
          </div>
        </Section>

        {/* 06 — Icons */}
        <Section number="06" title="ICONS">
          <h3 className="mb-3 text-sm font-semibold text-neutral-700">
            Outline Style
          </h3>
          <div className="flex flex-wrap gap-4 mb-6">
            {[Search, BookOpen, Play, Users, Settings, Home, Bell, Heart].map(
              (IconComp, i) => (
                <div
                  key={i}
                  className="flex h-10 w-10 items-center justify-center rounded-md border border-neutral-200"
                >
                  <Icon icon={IconComp} size={20} className="text-neutral-700" />
                </div>
              ),
            )}
          </div>

          <h3 className="mb-3 text-sm font-semibold text-neutral-700">
            Filled Style
          </h3>
          <div className="flex flex-wrap gap-4 mb-4">
            {[Star, Layers, BarChart3, Zap, Globe, Lock, Eye, Filter].map(
              (IconComp, i) => (
                <div
                  key={i}
                  className="flex h-10 w-10 items-center justify-center rounded-md bg-neutral-900"
                >
                  <Icon icon={IconComp} size={20} className="text-white" />
                </div>
              ),
            )}
          </div>

          <div className="text-xs text-neutral-500 space-y-1 mt-4">
            <p>Icon Specs:</p>
            <ul className="list-disc pl-4">
              <li>24x24px grid</li>
              <li>2px stroke width (outline)</li>
              <li>Rounded line caps</li>
              <li>Consistent optical balance</li>
            </ul>
          </div>
        </Section>

        {/* 07 — Buttons */}
        <Section number="07" title="BUTTONS">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-neutral-200 text-left text-xs font-semibold text-neutral-500">
                  <th className="pb-3 pr-6 w-24" />
                  <th className="pb-3 pr-6">Primary</th>
                  <th className="pb-3 pr-6">Secondary</th>
                  <th className="pb-3 pr-6">Tertiary</th>
                  <th className="pb-3">Text</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-neutral-100">
                  <td className="py-4 pr-6 text-xs font-medium text-neutral-500">
                    Default
                  </td>
                  <td className="py-4 pr-6">
                    <Button variant="primary">Get Started</Button>
                  </td>
                  <td className="py-4 pr-6">
                    <Button variant="secondary">Explore Courses</Button>
                  </td>
                  <td className="py-4 pr-6">
                    <Button variant="tertiary">View Lesson</Button>
                  </td>
                  <td className="py-4">
                    <Button variant="text">
                      Watch Video
                      <Play size={14} strokeWidth={2} />
                    </Button>
                  </td>
                </tr>
                <tr className="border-b border-neutral-100">
                  <td className="py-4 pr-6 text-xs font-medium text-neutral-500">
                    Hover
                  </td>
                  <td className="py-4 pr-6">
                    <Button variant="primary" className="bg-primary-400">
                      Get Started
                    </Button>
                  </td>
                  <td className="py-4 pr-6">
                    <Button variant="secondary" className="bg-primary-100">
                      Explore Courses
                    </Button>
                  </td>
                  <td className="py-4 pr-6">
                    <Button variant="tertiary" className="bg-neutral-100">
                      View Lesson
                    </Button>
                  </td>
                  <td className="py-4">
                    <Button variant="text" className="underline">
                      Watch Video
                      <Play size={14} strokeWidth={2} />
                    </Button>
                  </td>
                </tr>
                <tr>
                  <td className="py-4 pr-6 text-xs font-medium text-neutral-500">
                    Disabled
                  </td>
                  <td className="py-4 pr-6">
                    <Button variant="primary" disabled>
                      Get Started
                    </Button>
                  </td>
                  <td className="py-4 pr-6">
                    <Button variant="secondary" disabled>
                      Explore Courses
                    </Button>
                  </td>
                  <td className="py-4 pr-6">
                    <Button variant="tertiary" disabled>
                      View Lesson
                    </Button>
                  </td>
                  <td className="py-4">
                    <Button variant="text" disabled>
                      Watch Video
                      <Play size={14} strokeWidth={2} />
                    </Button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="text-xs text-neutral-500 space-y-1 mt-6">
            <p>Button Specs:</p>
            <ul className="list-disc pl-4">
              <li>Height: 44px (default)</li>
              <li>Padding: 0 16px (lg), 0 12px (md)</li>
              <li>Font: Inter Medium (14–16px)</li>
            </ul>
          </div>
        </Section>

        {/* 08 — Inputs */}
        <Section number="08" title="INPUTS">
          <div className="grid gap-8 md:grid-cols-2">
            <div>
              <h3 className="mb-3 text-sm font-semibold text-neutral-700">
                Search / Text Input
              </h3>
              <SearchInput />
            </div>
            <div>
              <h3 className="mb-3 text-sm font-semibold text-neutral-700">
                Select
              </h3>
              <Select>
                <option>Most Relevant</option>
                <option>Newest First</option>
                <option>Oldest First</option>
              </Select>
            </div>
          </div>

          <div className="text-xs text-neutral-500 space-y-1 mt-6">
            <p>Field Specs:</p>
            <ul className="list-disc pl-4">
              <li>Height: 44px</li>
              <li>Radius: 12px</li>
              <li>Border: 1px solid #E2E8F0</li>
              <li>Padding: 0 16px</li>
              <li>Focus: Border color #FB923C</li>
            </ul>
          </div>
        </Section>

        {/* 09 — Badges / Tags */}
        <Section number="09" title="BADGES / TAGS">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex flex-col items-start gap-2">
              <span className="text-xs text-neutral-500">Video</span>
              <Badge variant="video">VIDEO</Badge>
            </div>
            <div className="flex flex-col items-start gap-2">
              <span className="text-xs text-neutral-500">Lesson</span>
              <Badge variant="lesson">LESSON</Badge>
            </div>
            <div className="flex flex-col items-start gap-2">
              <span className="text-xs text-neutral-500">Popular</span>
              <Badge variant="popular">POPULAR</Badge>
            </div>
          </div>
        </Section>

        {/* 10 — Status / Indicators */}
        <Section number="10" title="STATUS / INDICATORS">
          <div className="flex flex-wrap gap-6">
            <StatusIndicator variant="in-progress" />
            <StatusIndicator variant="completed" />
            <StatusIndicator variant="now-playing" />
            <StatusIndicator variant="locked" />
          </div>
        </Section>

        {/* 11 — Progress Bar */}
        <Section number="11" title="PROGRESS BAR">
          <div className="max-w-lg space-y-4">
            <ProgressBar value={35} />
            <ProgressBar value={0} />
            <ProgressBar value={72} />
            <ProgressBar value={100} />
          </div>
        </Section>

        {/* 12 — Cards */}
        <Section number="12" title="CARDS">
          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <h3 className="mb-3 text-xs font-semibold text-neutral-500">
                Course Card
              </h3>
              <CourseCard
                title="Next.js for Production"
                description="Build scalable, high-performance web applications with Next.js."
                level="Intermediate"
                duration="19h 24m"
                moduleCount={12}
                icon="N"
              />
            </div>

            <div>
              <h3 className="mb-3 text-xs font-semibold text-neutral-500">
                Lesson Card (Video)
              </h3>
              <LessonVideoCard
                title="Data Fetching in Server Components"
                description="Learn how to fetch data on the server using async/await and Next.js best practices."
                lessonLabel="Lesson 5.1"
                duration="12:45"
                timestamp="12:45"
              />
            </div>

            <div>
              <h3 className="mb-3 text-xs font-semibold text-neutral-500">
                Lesson Card (Lesson)
              </h3>
              <LessonCard
                title="Data Fetching & Caching"
                description="Explore different data fetching methods in Next.js and how to cache and revalidate data for optimal performance."
                moduleLabel="Module 5"
              />
            </div>

            <div>
              <h3 className="mb-3 text-xs font-semibold text-neutral-500">
                Resource Card
              </h3>
              <ResourceCard
                title="Caching and Revalidation Guide"
                description="Deep dive into Next.js caching strategies."
                fileType="PDF"
                fileSize="1.2 MB"
              />
            </div>
          </div>
        </Section>

        {/* 13 — Navigation */}
        <Section number="13" title="NAVIGATION">
          <div className="space-y-6">
            <div>
              <h3 className="mb-3 text-xs font-semibold text-neutral-500">
                Breadcrumbs
              </h3>
              <Breadcrumbs
                items={[
                  { label: "All Courses", href: "#" },
                  { label: "Next.js for Production", href: "#" },
                  { label: "Data Fetching & Caching" },
                ]}
              />
            </div>

            <div>
              <h3 className="mb-3 text-xs font-semibold text-neutral-500">
                Pagination
              </h3>
              <Pagination
                currentPage={currentPage}
                totalPages={8}
                onPageChange={setCurrentPage}
              />
            </div>
          </div>
        </Section>

        {/* 14 — Principles */}
        <Section number="14" title="PRINCIPLES">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "Clarity First",
                description:
                  "Every element should communicate clearly.",
              },
              {
                title: "Consistency",
                description:
                  "Use components and patterns consistently across the platform.",
              },
              {
                title: "Focus & Calm",
                description:
                  "Remove noise and help learners focus on what matters.",
              },
              {
                title: "Accessible",
                description:
                  "Design with accessibility and inclusivity in mind.",
              },
            ].map((principle) => (
              <div key={principle.title} className="text-center">
                <h3 className="text-sm font-semibold text-neutral-900">
                  {principle.title}
                </h3>
                <p className="mt-1 text-xs text-neutral-500">
                  {principle.description}
                </p>
              </div>
            ))}
          </div>
        </Section>
      </div>
    </div>
  );
}
