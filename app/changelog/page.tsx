"use client";

import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/motion";
import { Sparkles, Tag, Zap, Bug, Plus, ArrowUp } from 'lucide-react';

interface ChangeEntry {
  version: string;
  date: string;
  badgeLabel: string;
  badgeClass: string;
  title: string;
  description: string;
  changes: string[];
}

const CHANGELOG: ChangeEntry[] = [
  {
    version: "v1.4.0",
    date: "June 2025",
    badgeLabel: "New Release",
    badgeClass: "text-blue-400 bg-blue-500/10 border-blue-500/20",
    title: "Settings Page & Personalization",
    description:
      "Introduced the Settings panel with options to customize Aria's display name, avatar accent color, and response speed. All preferences are now persisted in localStorage.",
    changes: [
      "✦ New: Settings page at /settings",
      "✦ New: Avatar color picker (6 preset colors)",
      "✦ New: Response speed slider (Fast / Normal / Thoughtful)",
      "✦ New: Dark mode toggle",
      "✦ Improved: Navbar now highlights the active route",
    ],
  },
  {
    version: "v1.3.0",
    date: "May 2025",
    badgeLabel: "New Release",
    badgeClass: "text-blue-400 bg-blue-500/10 border-blue-500/20",
    title: "Quick-Reply Chips & Typing Indicator",
    description:
      "Added animated quick-reply suggestion chips below the chat input and a three-dot animated typing indicator that appears while Aria composes a response.",
    changes: [
      "✦ New: Quick-reply suggestion chips",
      "✦ New: Animated three-dot typing indicator",
      "✦ New: Auto-scroll to latest message",
      "✦ Improved: Message timestamps now show relative time",
      "✦ Fixed: Input field no longer loses focus after sending",
    ],
  },
  {
    version: "v1.2.0",
    date: "April 2025",
    badgeLabel: "Improvement",
    badgeClass: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
    title: "Expanded Keyword Engine",
    description:
      "The rule-based response engine was significantly expanded, adding coverage for creative writing, technical questions, productivity topics, and small talk.",
    changes: [
      "✦ New: 30+ additional keyword rules",
      "✦ New: Fallback response variety (5 rotating defaults)",
      "✦ Improved: Keyword priority ordering for more accurate matches",
      "✦ Improved: Response quality for coding and math topics",
      "✦ Fixed: Edge case where empty input triggered a bot reply",
    ],
  },
  {
    version: "v1.1.0",
    date: "March 2025",
    badgeLabel: "Improvement",
    badgeClass: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
    title: "UI Polish & Animations",
    description:
      "Major visual overhaul bringing smooth Framer Motion animations, improved message bubble styling, and a polished header with online status indicator.",
    changes: [
      "✦ New: Framer Motion enter animations on all messages",
      "✦ New: Online status indicator in chat header",
      "✦ Improved: Message bubble border radius and shadow",
      "✦ Improved: Mobile layout and touch targets",
      "✦ Fixed: Navbar scroll behavior on sub-pages",
    ],
  },
  {
    version: "v1.0.0",
    date: "February 2025",
    badgeLabel: "Launch",
    badgeClass: "text-purple-400 bg-purple-500/10 border-purple-500/20",
    title: "Initial Release",
    description:
      "Aria launched as a fully client-side AI chatbot with no backend, no API calls, and a rule-based keyword response engine built entirely in React state.",
    changes: [
      "✦ New: Full-height chat window",
      "✦ New: User and bot message bubbles",
      "✦ New: Rule-based keyword matching engine",
      "✦ New: Text input with Enter-key support",
      "✦ New: Responsive layout for all screen sizes",
    ],
  },
];

export default function ChangelogPage() {
  return (
    <div className="relative min-h-screen bg-slate-950 pt-24 pb-32 overflow-hidden">
      {/* Background glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full bg-blue-600/8 blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-blue-800/[0.06] blur-[100px]" />
      </div>

      <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center text-center gap-6 mb-20"
        >
          <motion.div variants={fadeInUp}>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium">
              <Sparkles className="w-3.5 h-3.5" />
              Changelog
            </span>
          </motion.div>

          <motion.h1
            variants={fadeInUp}
            className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white text-balance leading-tight"
          >
            What&apos;s new in{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-600">
              Aria
            </span>
          </motion.h1>

          <motion.p
            variants={fadeInUp}
            className="max-w-xl text-lg text-slate-400 leading-relaxed"
          >
            A running log of improvements, new features, and fixes — newest
            first.
          </motion.p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-3 top-2 bottom-2 w-px border-l-2 border-blue-500/30" />

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="flex flex-col gap-12"
          >
            {CHANGELOG.map((entry) => (
              <motion.div
                key={entry.version}
                variants={fadeInUp}
                whileInView="visible"
                initial="hidden"
                viewport={{ once: true, margin: "-60px" }}
                className="relative pl-10"
              >
                {/* Dot */}
                <div className="absolute left-0 top-1.5 w-3 h-3 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(37,99,235,0.6)] ring-4 ring-slate-950" />

                {/* Card */}
                <div className="rounded-2xl bg-slate-900/60 border border-white/[0.08] p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.3)] hover:border-blue-500/20 transition-all duration-300">
                  {/* Header row */}
                  <div className="flex flex-wrap items-center gap-3 mb-4">
                    <span className="text-xs font-mono font-semibold text-slate-500">
                      {entry.version}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border text-xs font-semibold ${
                        entry.badgeClass
                      }`}
                    >
                      <Tag className="w-3 h-3" />
                      {entry.badgeLabel}
                    </span>
                    <span className="text-xs text-slate-500 ml-auto">
                      {entry.date}
                    </span>
                  </div>

                  <h2 className="text-lg font-semibold text-white mb-2">
                    {entry.title}
                  </h2>

                  <p className="text-sm text-slate-400 leading-relaxed mb-5">
                    {entry.description}
                  </p>

                  {/* Changes list */}
                  <ul className="flex flex-col gap-2">
                    {entry.changes.map((change) => (
                      <li
                        key={change}
                        className="text-sm text-slate-300 leading-relaxed"
                      >
                        {change}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          className="mt-20 flex flex-col items-center gap-4 text-center"
        >
          <div className="w-px h-12 bg-gradient-to-b from-blue-500/40 to-transparent" />
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium">
            <ArrowUp className="w-3.5 h-3.5" />
            You&apos;re all caught up!
          </span>
          <p className="text-sm text-slate-500">
            Follow along as Aria continues to evolve.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
