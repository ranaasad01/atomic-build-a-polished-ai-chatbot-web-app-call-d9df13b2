"use client";

import { motion } from "framer-motion";
import {
  fadeInUp,
  staggerContainer,
  scaleIn,
  slideInLeft,
  slideInRight,
} from "@/lib/motion";
import { Sparkles, Brain, Zap, Lock, Code2, Users, Heart } from 'lucide-react';

// ---------------------------------------------------------------------------
// Mini chat mockup data
// ---------------------------------------------------------------------------
const mockMessages = [
  { id: 1, role: "user", text: "How does Aria work?" },
  {
    id: 2,
    role: "bot",
    text: "I run entirely in your browser using keyword matching — no servers needed!",
  },
];

// ---------------------------------------------------------------------------
// Engine steps
// ---------------------------------------------------------------------------
const engineSteps = [
  {
    number: "1",
    icon: Zap,
    title: "Input Parsing",
    description:
      "Your message is normalized (lowercased, trimmed) and tokenized into individual keywords ready for matching.",
  },
  {
    number: "2",
    icon: Brain,
    title: "Keyword Matching",
    description:
      "Keywords are matched against a priority-ordered rule table covering dozens of topics — all evaluated in microseconds.",
  },
  {
    number: "3",
    icon: Sparkles,
    title: "Response Selection",
    description:
      "The best-matching rule's response is selected and displayed with a realistic typing delay for a natural feel.",
  },
];

// ---------------------------------------------------------------------------
// Values
// ---------------------------------------------------------------------------
const values = [
  {
    icon: Code2,
    title: "Open & Transparent",
    description:
      "The entire engine is readable in the source code. No black boxes, no hidden logic — just clean, inspectable TypeScript.",
  },
  {
    icon: Lock,
    title: "Privacy First",
    description:
      "Zero data collection. No cookies, no telemetry, no API keys. Your words stay in your browser and are cleared on refresh.",
  },
  {
    icon: Heart,
    title: "Delightful UX",
    description:
      "Smooth animations, typing indicators, and quick-reply chips make every interaction feel alive and responsive.",
  },
];

// ---------------------------------------------------------------------------
// Code snippet (static string — no runtime evaluation)
// ---------------------------------------------------------------------------
const codeSnippet = `function matchResponse(input: string): string {
  const normalized = input.toLowerCase().trim();
  const tokens = normalized.split(/\\s+/);

  for (const rule of RULES) {
    const hit = rule.keywords.some(
      (kw) => tokens.includes(kw)
    );
    if (hit) return rule.response;
  }

  return DEFAULT_RESPONSE;
}`;

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------
export default function AboutPage() {
  return (
    <div className="bg-slate-950 text-slate-100">
      {/* ------------------------------------------------------------------ */}
      {/* 1. HERO */}
      {/* ------------------------------------------------------------------ */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden pt-16">
        {/* Background glows */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-blue-600/10 blur-[120px]" />
          <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] rounded-full bg-blue-800/[0.08] blur-[100px]" />
        </div>

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="flex flex-col items-center text-center gap-8"
          >
            {/* Badge */}
            <motion.div variants={fadeInUp}>
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium">
                <Sparkles className="w-3.5 h-3.5" />
                About Aria
              </span>
            </motion.div>

            {/* Heading */}
            <motion.h1
              variants={fadeInUp}
              className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white text-balance leading-[1.08]"
            >
              Built for the way{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-600">
                you think
              </span>
            </motion.h1>

            {/* Subtext */}
            <motion.p
              variants={fadeInUp}
              className="max-w-2xl text-lg sm:text-xl text-slate-400 leading-relaxed text-pretty"
            >
              Aria is a fully client-side AI chatbot with no backend, no API
              calls, and no data ever leaving your browser. Everything happens
              right here — instant, private, and always available.
            </motion.p>

            {/* Decorative animated orb */}
            <motion.div
              variants={scaleIn}
              className="relative w-24 h-24 mt-4"
            >
              <motion.div
                animate={{ scale: [1, 1.15, 1], opacity: [0.6, 1, 0.6] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute inset-0 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 blur-xl"
              />
              <div className="relative w-full h-full rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center shadow-[0_0_40px_rgba(37,99,235,0.6)]">
                <Sparkles className="w-10 h-10 text-white" />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* 2. WHAT IS ARIA */}
      {/* ------------------------------------------------------------------ */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 right-0 w-[400px] h-[400px] rounded-full bg-blue-600/5 blur-[100px]" />
        </div>

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Left — text */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              className="flex flex-col gap-6"
            >
              <motion.div variants={slideInLeft}>
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold uppercase tracking-widest mb-2">
                  <Brain className="w-3 h-3" />
                  What is Aria?
                </span>
              </motion.div>

              <motion.h2
                variants={slideInLeft}
                className="text-4xl sm:text-5xl font-bold tracking-tight text-white text-balance leading-tight"
              >
                What is Aria?
              </motion.h2>

              <motion.div
                variants={staggerContainer}
                className="flex flex-col gap-4 text-slate-400 leading-relaxed"
              >
                <motion.p variants={fadeInUp}>
                  Aria is a polished browser-based chatbot that responds
                  instantly using a rule-based keyword engine built entirely in
                  React state. There are no network requests, no loading
                  spinners waiting on a remote model — just immediate,
                  deterministic replies.
                </motion.p>
                <motion.p variants={fadeInUp}>
                  Unlike cloud AI services, Aria processes everything locally.
                  Your conversations never leave your device. There is no
                  account, no session token, and no data stored anywhere outside
                  your browser tab.
                </motion.p>
                <motion.p variants={fadeInUp}>
                  It was designed to demonstrate that great conversational UX
                  doesn&apos;t require a backend. With the right architecture,
                  smooth animations, and thoughtful copy, a rule-based engine
                  can feel genuinely delightful.
                </motion.p>
              </motion.div>
            </motion.div>

            {/* Right — mini chat mockup */}
            <motion.div
              variants={slideInRight}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
            >
              <div className="rounded-2xl bg-slate-900/60 border border-white/[0.08] overflow-hidden shadow-[0_8px_40px_rgba(0,0,0,0.4)]">
                {/* Chat header */}
                <div className="flex items-center gap-3 px-5 py-4 border-b border-white/[0.08] bg-slate-900/80">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center shadow-[0_0_12px_rgba(37,99,235,0.5)]">
                    <Sparkles className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">Aria</p>
                    <div className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                      <span className="text-xs text-slate-400">Online</span>
                    </div>
                  </div>
                </div>

                {/* Messages */}
                <div className="flex flex-col gap-4 p-5">
                  {mockMessages.map((msg) =>
                    msg.role === "user" ? (
                      <div key={msg.id} className="flex justify-end">
                        <div className="max-w-[75%] px-4 py-2.5 rounded-2xl rounded-br-sm bg-blue-600 text-white text-sm leading-relaxed">
                          {msg.text}
                        </div>
                      </div>
                    ) : (
                      <div key={msg.id} className="flex justify-start">
                        <div className="max-w-[75%] px-4 py-2.5 rounded-2xl rounded-bl-sm bg-slate-800 border border-white/[0.08] text-slate-200 text-sm leading-relaxed">
                          {msg.text}
                        </div>
                      </div>
                    )
                  )}
                </div>

                {/* Fake input */}
                <div className="px-5 pb-5">
                  <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800/60 border border-white/[0.08]">
                    <span className="flex-1 text-sm text-slate-500">
                      Ask Aria anything…
                    </span>
                    <div className="w-7 h-7 rounded-lg bg-blue-600 flex items-center justify-center">
                      <Zap className="w-3.5 h-3.5 text-white" />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* 3. HOW THE ENGINE WORKS */}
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
                <Zap className="w-3 h-3" />
                Under the Hood
              </span>
              <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-white text-balance leading-tight mb-4">
                How the rule-based engine works
              </h2>
              <p className="text-lg text-slate-400 leading-relaxed">
                No neural networks, no cloud calls. Just fast, deterministic
                pattern matching that runs in microseconds — entirely in your
                browser.
              </p>
            </motion.div>

            {/* Step cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {engineSteps.map((step) => (
                <motion.div
                  key={step.number}
                  variants={scaleIn}
                  whileHover={{ y: -4, transition: { duration: 0.2 } }}
                  className="group relative rounded-2xl bg-slate-900/60 border border-white/[0.08] p-8 overflow-hidden shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.3)] hover:border-blue-500/20 transition-all duration-300"
                >
                  <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-blue-600/5 blur-[40px] pointer-events-none" />

                  {/* Number badge */}
                  <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center mb-5 text-white font-bold text-sm shadow-[0_0_12px_rgba(37,99,235,0.4)]">
                    {step.number}
                  </div>

                  {/* Icon */}
                  <div className="w-11 h-11 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mb-5 group-hover:bg-blue-500/20 transition-colors duration-300">
                    <step.icon className="w-5 h-5 text-blue-400" />
                  </div>

                  <h3 className="text-lg font-semibold text-white mb-3">
                    {step.title}
                  </h3>
                  <p className="text-slate-400 leading-relaxed text-sm">
                    {step.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* 4. TECHNOLOGY SECTION */}
      {/* ------------------------------------------------------------------ */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full bg-blue-600/5 blur-[100px]" />
        </div>

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-24">
          {/* Row 1 — text left, code right */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              className="flex flex-col gap-6"
            >
              <motion.div variants={slideInLeft}>
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold uppercase tracking-widest mb-2">
                  <Code2 className="w-3 h-3" />
                  Technology
                </span>
              </motion.div>
              <motion.h2
                variants={slideInLeft}
                className="text-4xl sm:text-5xl font-bold tracking-tight text-white text-balance leading-tight"
              >
                Built on modern web tech
              </motion.h2>
              <motion.p variants={fadeInUp} className="text-slate-400 leading-relaxed">
                Aria is built with Next.js 15 App Router, React 18, Framer
                Motion for silky animations, Tailwind CSS for styling, and
                TypeScript throughout — all running client-side with zero server
                dependencies. No Node.js process handles your messages. Ever.
              </motion.p>
              <motion.ul variants={staggerContainer} className="flex flex-col gap-2 mt-2">
                {["Next.js 15 App Router", "React 18", "Framer Motion", "Tailwind CSS", "TypeScript"].map((tech) => (
                  <motion.li
                    key={tech}
                    variants={fadeInUp}
                    className="flex items-center gap-2 text-sm text-slate-300"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-400 flex-shrink-0" />
                    {tech}
                  </motion.li>
                ))}
              </motion.ul>
            </motion.div>

            {/* Code block */}
            <motion.div
              variants={slideInRight}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
            >
              <div className="rounded-2xl bg-slate-900/80 border border-white/[0.08] overflow-hidden shadow-[0_8px_40px_rgba(0,0,0,0.4)]">
                {/* Fake window chrome */}
                <div className="flex items-center gap-2 px-4 py-3 border-b border-white/[0.08] bg-slate-900">
                  <span className="w-3 h-3 rounded-full bg-red-500/60" />
                  <span className="w-3 h-3 rounded-full bg-yellow-500/60" />
                  <span className="w-3 h-3 rounded-full bg-green-500/60" />
                  <span className="ml-3 text-xs text-slate-500 font-mono">
                    engine.ts
                  </span>
                </div>
                <pre className="p-5 text-xs text-slate-300 font-mono leading-relaxed overflow-x-auto">
                  <code>{codeSnippet}</code>
                </pre>
              </div>
            </motion.div>
          </div>

          {/* Row 2 — shield left, text right */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Shield visual */}
            <motion.div
              variants={slideInLeft}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              className="flex items-center justify-center"
            >
              <div className="relative w-56 h-56 flex items-center justify-center">
                <motion.div
                  animate={{ scale: [1, 1.12, 1], opacity: [0.4, 0.8, 0.4] }}
                  transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute inset-0 rounded-full bg-blue-600/20 blur-2xl"
                />
                <div className="relative w-40 h-40 rounded-full bg-slate-900/80 border border-white/[0.08] flex items-center justify-center shadow-[0_0_40px_rgba(37,99,235,0.2)]">
                  <Lock className="w-16 h-16 text-blue-400" />
                </div>
              </div>
            </motion.div>

            {/* Text */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              className="flex flex-col gap-6"
            >
              <motion.div variants={slideInRight}>
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold uppercase tracking-widest mb-2">
                  <Lock className="w-3 h-3" />
                  Privacy
                </span>
              </motion.div>
              <motion.h2
                variants={slideInRight}
                className="text-4xl sm:text-5xl font-bold tracking-tight text-white text-balance leading-tight"
              >
                Privacy by design
              </motion.h2>
              <motion.p variants={fadeInUp} className="text-slate-400 leading-relaxed">
                No API keys. No telemetry. No cookies. No data sent anywhere.
                Conversations exist only in React state and are cleared the
                moment you close or refresh the tab. Aria was built from the
                ground up with the assumption that your words are yours alone.
              </motion.p>
              <motion.ul variants={staggerContainer} className="flex flex-col gap-2 mt-2">
                {[
                  "Zero network requests during chat",
                  "No localStorage writes by default",
                  "No third-party analytics",
                  "No user accounts required",
                ].map((point) => (
                  <motion.li
                    key={point}
                    variants={fadeInUp}
                    className="flex items-center gap-2 text-sm text-slate-300"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 flex-shrink-0" />
                    {point}
                  </motion.li>
                ))}
              </motion.ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* 5. VALUES SECTION */}
      {/* ------------------------------------------------------------------ */}
      <section className="relative py-24 md:py-32 overflow-hidden bg-slate-900/30">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full bg-blue-600/5 blur-[100px]" />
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
                <Users className="w-3 h-3" />
                Our Values
              </span>
              <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-white text-balance leading-tight mb-4">
                What we stand for
              </h2>
              <p className="text-lg text-slate-400 leading-relaxed">
                Every design decision in Aria reflects a core belief about how
                software should treat the people who use it.
              </p>
            </motion.div>

            {/* Value cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {values.map((value) => (
                <motion.div
                  key={value.title}
                  variants={scaleIn}
                  whileHover={{ y: -4, transition: { duration: 0.2 } }}
                  className="group relative rounded-2xl bg-slate-900/60 border border-white/[0.08] p-8 overflow-hidden shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.3)] hover:border-blue-500/20 transition-all duration-300"
                >
                  <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-blue-600/5 blur-[40px] pointer-events-none" />
                  <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mb-6 group-hover:bg-blue-500/20 transition-colors duration-300">
                    <value.icon className="w-6 h-6 text-blue-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-3">
                    {value.title}
                  </h3>
                  <p className="text-slate-400 leading-relaxed text-sm">
                    {value.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
