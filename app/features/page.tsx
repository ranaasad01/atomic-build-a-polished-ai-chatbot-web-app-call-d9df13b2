"use client";

import { motion } from "framer-motion";
import {
  fadeInUp,
  fadeIn,
  staggerContainer,
  scaleIn,
  slideInLeft,
  slideInRight,
} from "@/lib/motion";
import { Sparkles, MessageCircle, Lock, Zap, Brain, Palette, Globe, Clock, Code2, Shield, Smile, LayoutGrid } from 'lucide-react';
import Link from "next/link";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------
interface FeaturePill {
  label: string;
}

interface SplitSection {
  id: string;
  layout: "text-left" | "text-right";
  heading: string;
  body: string;
  pills: FeaturePill[];
  visual: React.ReactNode;
}

interface GridFeature {
  icon: React.ElementType;
  title: string;
  description: string;
}

// ---------------------------------------------------------------------------
// Decorative visuals
// ---------------------------------------------------------------------------
function ChatVisual() {
  return (
    <div className="rounded-2xl bg-slate-900/80 border border-white/[0.08] p-6 shadow-[0_8px_32px_-8px_rgba(0,0,0,0.5)] flex flex-col gap-4">
      {/* Bot bubble */}
      <div className="flex items-end gap-3">
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center flex-shrink-0 shadow-[0_0_12px_rgba(37,99,235,0.4)]">
          <Sparkles className="w-4 h-4 text-white" />
        </div>
        <div className="bg-slate-800 border border-white/[0.08] text-slate-200 rounded-2xl rounded-bl-sm px-4 py-2.5 text-sm max-w-[200px]">
          Hi! How can I help you today?
        </div>
      </div>
      {/* User bubble */}
      <div className="flex justify-end">
        <div className="bg-blue-600 text-white rounded-2xl rounded-br-sm px-4 py-2.5 text-sm max-w-[200px]">
          Tell me something interesting!
        </div>
      </div>
      {/* Typing indicator */}
      <div className="flex items-end gap-3">
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center flex-shrink-0 shadow-[0_0_12px_rgba(37,99,235,0.4)]">
          <Sparkles className="w-4 h-4 text-white" />
        </div>
        <div className="bg-slate-800 border border-white/[0.08] rounded-2xl rounded-bl-sm px-4 py-3 flex items-center gap-1.5">
          <span
            className="w-2 h-2 rounded-full bg-blue-400 animate-bounce"
            style={{ animationDelay: "0ms" }}
          />
          <span
            className="w-2 h-2 rounded-full bg-blue-400 animate-bounce"
            style={{ animationDelay: "150ms" }}
          />
          <span
            className="w-2 h-2 rounded-full bg-blue-400 animate-bounce"
            style={{ animationDelay: "300ms" }}
          />
        </div>
      </div>
    </div>
  );
}

function PrivacyVisual() {
  return (
    <div className="rounded-2xl bg-slate-900/80 border border-white/[0.08] p-8 shadow-[0_8px_32px_-8px_rgba(0,0,0,0.5)] flex flex-col items-center gap-6">
      <div className="relative flex items-center justify-center">
        <div className="absolute w-28 h-28 rounded-full border-2 border-blue-500/30 animate-pulse" />
        <div className="absolute w-20 h-20 rounded-full border border-blue-500/20" />
        <div className="w-16 h-16 rounded-full bg-blue-500/10 border border-blue-500/30 flex items-center justify-center shadow-[0_0_24px_rgba(37,99,235,0.3)]">
          <Shield className="w-8 h-8 text-blue-400" />
        </div>
      </div>
      <div className="flex flex-wrap justify-center gap-2">
        {["No API keys", "No telemetry", "No data stored"].map((badge) => (
          <span
            key={badge}
            className="px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-300 text-xs font-medium"
          >
            {badge}
          </span>
        ))}
      </div>
    </div>
  );
}

function ChipsVisual() {
  const chips = [
    "Tell me a joke",
    "Write a poem",
    "Explain AI",
    "Help me code",
  ];
  return (
    <div className="rounded-2xl bg-slate-900/80 border border-white/[0.08] p-6 shadow-[0_8px_32px_-8px_rgba(0,0,0,0.5)] flex flex-col gap-5">
      <p className="text-xs text-slate-500 uppercase tracking-widest font-semibold">
        Quick replies
      </p>
      <div className="flex flex-wrap gap-2">
        {chips.map((chip) => (
          <span
            key={chip}
            className="px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-300 text-sm font-medium cursor-pointer hover:bg-blue-500/20 transition-colors duration-200"
          >
            {chip}
          </span>
        ))}
      </div>
      <div className="flex items-center gap-2 mt-1">
        <Clock className="w-3.5 h-3.5 text-slate-600" />
        <span className="text-xs text-slate-600">Today at 2:41 PM</span>
      </div>
    </div>
  );
}

function SettingsVisual() {
  const colors = ["#2563EB", "#7C3AED", "#059669", "#DC2626", "#D97706"];
  return (
    <div className="rounded-2xl bg-slate-900/80 border border-white/[0.08] p-6 shadow-[0_8px_32px_-8px_rgba(0,0,0,0.5)] flex flex-col gap-5">
      <p className="text-xs text-slate-500 uppercase tracking-widest font-semibold">
        Appearance
      </p>
      {/* Color swatches */}
      <div className="flex items-center gap-3">
        {colors.map((color, i) => (
          <div
            key={color}
            className="w-8 h-8 rounded-full border-2 transition-all duration-200"
            style={{
              backgroundColor: color,
              borderColor: i === 0 ? "white" : "transparent",
              boxShadow: i === 0 ? `0 0 0 2px ${color}55` : "none",
            }}
          />
        ))}
      </div>
      {/* Toggle */}
      <div className="flex items-center justify-between">
        <span className="text-sm text-slate-300">Dark mode</span>
        <div className="w-10 h-6 rounded-full bg-blue-600 flex items-center px-1 cursor-pointer">
          <div className="w-4 h-4 rounded-full bg-white shadow ml-auto" />
        </div>
      </div>
      {/* Name field */}
      <div className="flex flex-col gap-1">
        <span className="text-xs text-slate-500">Display name</span>
        <div className="px-3 py-2 rounded-lg bg-slate-800 border border-white/[0.08] text-sm text-slate-300">
          Aria
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Data
// ---------------------------------------------------------------------------
const splitSections: SplitSection[] = [
  {
    id: "instant-responses",
    layout: "text-left",
    heading: "Instant, intelligent responses",
    body: "Aria's keyword-matching engine processes your input in milliseconds. With a priority-ordered rule table covering greetings, questions, creative tasks, technical topics, and more, you get relevant, contextual replies every time — with zero network latency.",
    pills: [
      { label: "Zero latency" },
      { label: "Keyword engine" },
      { label: "50+ topics covered" },
    ],
    visual: <ChatVisual />,
  },
  {
    id: "privacy-first",
    layout: "text-right",
    heading: "Privacy-first architecture",
    body: "Every conversation lives exclusively in React state. No API calls, no cookies, no localStorage writes for chat history. When you close the tab, the conversation is gone — by design. Aria is the chatbot that respects your privacy without asking you to trust it.",
    pills: [
      { label: "100% client-side" },
      { label: "No accounts needed" },
      { label: "GDPR-friendly" },
    ],
    visual: <PrivacyVisual />,
  },
  {
    id: "polished-experience",
    layout: "text-left",
    heading: "Polished chat experience",
    body: "Smooth message animations, an animated three-dot typing indicator, auto-scroll to the latest message, timestamps on every bubble, and quick-reply suggestion chips — Aria feels like a premium product because every detail was considered.",
    pills: [
      { label: "Typing indicator" },
      { label: "Quick-reply chips" },
      { label: "Auto-scroll" },
    ],
    visual: <ChipsVisual />,
  },
  {
    id: "customizable",
    layout: "text-right",
    heading: "Fully customizable",
    body: "Head to Settings to personalize Aria's display name, choose an avatar accent color, adjust response speed, and toggle dark mode. All preferences are persisted in localStorage so your setup survives page refreshes.",
    pills: [
      { label: "Custom name" },
      { label: "Avatar color" },
      { label: "Dark mode toggle" },
    ],
    visual: <SettingsVisual />,
  },
];

const gridFeatures: GridFeature[] = [
  {
    icon: Zap,
    title: "Animated typing indicator",
    description:
      "Three-dot bounce animation signals Aria is 'thinking' before every reply.",
  },
  {
    icon: MessageCircle,
    title: "Enter-key support",
    description:
      "Send messages with Enter or the send button — whichever feels natural to you.",
  },
  {
    icon: Clock,
    title: "Message timestamps",
    description:
      "Every bubble shows a human-readable time so you always know when it was sent.",
  },
  {
    icon: Globe,
    title: "Responsive layout",
    description:
      "Looks great on mobile, tablet, and desktop with a fluid, adaptive design.",
  },
  {
    icon: Code2,
    title: "Accessible markup",
    description:
      "Semantic HTML, visible focus rings, and ARIA labels throughout the interface.",
  },
  {
    icon: Smile,
    title: "Instant setup",
    description:
      "Open the URL and start chatting. No sign-up, no install, no waiting required.",
  },
];

// ---------------------------------------------------------------------------
// Sub-components
// ---------------------------------------------------------------------------
function FeaturePills({ pills }: { pills: FeaturePill[] }) {
  return (
    <div className="flex flex-wrap gap-2 mt-6">
      {pills.map((pill) => (
        <span
          key={pill.label}
          className="px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-300 text-xs font-medium"
        >
          {pill.label}
        </span>
      ))}
    </div>
  );
}

function SplitSectionBlock({ section }: { section: SplitSection }) {
  const isTextLeft = section.layout === "text-left";

  const textBlock = (
    <motion.div
      variants={isTextLeft ? slideInLeft : slideInRight}
      className="flex flex-col justify-center"
    >
      <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white leading-tight mb-4">
        {section.heading}
      </h2>
      <p className="text-slate-400 leading-relaxed text-lg">{section.body}</p>
      <FeaturePills pills={section.pills} />
    </motion.div>
  );

  const visualBlock = (
    <motion.div
      variants={isTextLeft ? slideInRight : slideInLeft}
      className="flex items-center justify-center"
    >
      {section.visual}
    </motion.div>
  );

  return (
    <motion.div
      id={section.id}
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center"
    >
      {isTextLeft ? (
        <>
          {textBlock}
          {visualBlock}
        </>
      ) : (
        <>
          <div className="order-2 lg:order-1">{visualBlock}</div>
          <div className="order-1 lg:order-2">{textBlock}</div>
        </>
      )}
    </motion.div>
  );
}

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------
export default function FeaturesPage() {
  return (
    <div className="flex flex-col">
      {/* ------------------------------------------------------------------ */}
      {/* HERO */}
      {/* ------------------------------------------------------------------ */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden pt-24 pb-20">
        {/* Background glow */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] rounded-full bg-blue-600/10 blur-[120px]" />
          <div className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
              backgroundSize: "60px 60px",
            }}
          />
        </div>

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="flex flex-col items-center gap-6"
          >
            <motion.div variants={fadeInUp}>
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium">
                <LayoutGrid className="w-3.5 h-3.5" />
                Features
              </span>
            </motion.div>

            <motion.h1
              variants={fadeInUp}
              className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white text-balance leading-[1.08]"
            >
              Everything you need in a{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-600">
                chat companion
              </span>
            </motion.h1>

            <motion.p
              variants={fadeInUp}
              className="max-w-2xl text-lg sm:text-xl text-slate-400 leading-relaxed"
            >
              Aria packs a full suite of conversational features into a single
              browser tab — no installs, no accounts, no waiting.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* ALTERNATING SPLIT SECTIONS */}
      {/* ------------------------------------------------------------------ */}
      <section className="relative py-16 md:py-24 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/3 right-0 w-[400px] h-[400px] rounded-full bg-blue-600/5 blur-[100px]" />
          <div className="absolute bottom-1/3 left-0 w-[400px] h-[400px] rounded-full bg-blue-800/5 blur-[100px]" />
        </div>

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-24 md:gap-32">
          {splitSections.map((section) => (
            <SplitSectionBlock key={section.id} section={section} />
          ))}
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* FEATURE GRID */}
      {/* ------------------------------------------------------------------ */}
      <section className="relative py-24 md:py-32 overflow-hidden bg-slate-900/30">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full bg-blue-600/5 blur-[80px]" />
        </div>

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="flex flex-col gap-16"
          >
            {/* Header */}
            <motion.div variants={fadeInUp} className="text-center max-w-2xl mx-auto">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold uppercase tracking-widest mb-4">
                <Sparkles className="w-3 h-3" />
                Details
              </span>
              <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-white text-balance leading-tight mb-4">
                Every detail, considered
              </h2>
              <p className="text-lg text-slate-400 leading-relaxed">
                From the first keystroke to the last message, Aria is designed
                to feel effortless and delightful at every step.
              </p>
            </motion.div>

            {/* Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {gridFeatures.map((feature) => {
                const Icon = feature.icon;
                return (
                  <motion.div
                    key={feature.title}
                    variants={scaleIn}
                    whileHover={{ y: -4, transition: { duration: 0.2 } }}
                    className="group relative rounded-2xl bg-slate-900/60 border border-white/[0.08] p-6 overflow-hidden shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.3)] hover:border-blue-500/20 transition-all duration-300"
                  >
                    <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-blue-600/5 blur-[40px] pointer-events-none" />
                    <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mb-4 group-hover:bg-blue-500/20 transition-colors duration-300">
                      <Icon className="w-5 h-5 text-blue-400" />
                    </div>
                    <h3 className="text-base font-semibold text-white mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-slate-400 leading-relaxed">
                      {feature.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* CTA */}
      {/* ------------------------------------------------------------------ */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full bg-blue-600/10 blur-[100px]" />
        </div>

        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="flex flex-col items-center gap-6"
          >
            <motion.div variants={fadeInUp}>
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium">
                <Sparkles className="w-3.5 h-3.5" />
                Get started
              </span>
            </motion.div>

            <motion.h2
              variants={fadeInUp}
              className="text-4xl sm:text-5xl font-bold tracking-tight text-white text-balance leading-tight"
            >
              Ready to meet Aria?
            </motion.h2>

            <motion.p
              variants={fadeInUp}
              className="text-lg text-slate-400 leading-relaxed max-w-xl"
            >
              Jump straight into a conversation — no sign-up, no download, no
              waiting. Aria is ready when you are.
            </motion.p>

            <motion.div variants={fadeInUp}>
              <Link
                href="/"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-base transition-all duration-300 shadow-[0_0_20px_rgba(37,99,235,0.4)] hover:shadow-[0_0_32px_rgba(37,99,235,0.6)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <MessageCircle className="w-5 h-5" />
                Start chatting with Aria
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
