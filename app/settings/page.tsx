"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer, scaleIn } from "@/lib/motion";
import { Sparkles, User, Palette, Zap, Moon, Sun, RotateCcw, Check, Save } from 'lucide-react';

const STORAGE_KEY = "aria-settings";

const PRESET_COLORS = [
  "#2563EB",
  "#7C3AED",
  "#059669",
  "#DC2626",
  "#D97706",
  "#DB2777",
];

type ResponseSpeed = "fast" | "normal" | "thoughtful";

interface AriaSettings {
  ariaName: string;
  avatarColor: string;
  responseSpeed: ResponseSpeed;
  darkMode: boolean;
}

const DEFAULT_SETTINGS: AriaSettings = {
  ariaName: "Aria",
  avatarColor: "#2563EB",
  responseSpeed: "normal",
  darkMode: false,
};

const SPEED_OPTIONS: { value: ResponseSpeed; label: string; desc: string }[] = [
  { value: "fast", label: "Fast", desc: "~0.5s delay" },
  { value: "normal", label: "Normal", desc: "~1.2s delay" },
  { value: "thoughtful", label: "Thoughtful", desc: "~2.5s delay" },
];

export default function SettingsPage() {
  const [ariaName, setAriaName] = useState(DEFAULT_SETTINGS.ariaName);
  const [avatarColor, setAvatarColor] = useState(DEFAULT_SETTINGS.avatarColor);
  const [responseSpeed, setResponseSpeed] = useState<ResponseSpeed>(
    DEFAULT_SETTINGS.responseSpeed
  );
  const [darkMode, setDarkMode] = useState(DEFAULT_SETTINGS.darkMode);
  const [saved, setSaved] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed: Partial<AriaSettings> = JSON.parse(raw);
        if (typeof parsed.ariaName === "string") setAriaName(parsed.ariaName);
        if (typeof parsed.avatarColor === "string")
          setAvatarColor(parsed.avatarColor);
        if (
          parsed.responseSpeed === "fast" ||
          parsed.responseSpeed === "normal" ||
          parsed.responseSpeed === "thoughtful"
        )
          setResponseSpeed(parsed.responseSpeed);
        if (typeof parsed.darkMode === "boolean") setDarkMode(parsed.darkMode);
      }
    } catch {
      // ignore malformed data
    }
  }, []);

  function handleSave() {
    const settings: AriaSettings = { ariaName, avatarColor, responseSpeed, darkMode };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch {
      // ignore storage errors
    }
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  function handleReset() {
    setAriaName(DEFAULT_SETTINGS.ariaName);
    setAvatarColor(DEFAULT_SETTINGS.avatarColor);
    setResponseSpeed(DEFAULT_SETTINGS.responseSpeed);
    setDarkMode(DEFAULT_SETTINGS.darkMode);
    setSaved(false);
  }

  // Prevent hydration mismatch — render stable skeleton until mounted
  if (!mounted) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 rounded-full border-2 border-blue-500 border-t-transparent animate-spin" />
      </div>
    );
  }

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Background glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-blue-600/8 blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] rounded-full bg-blue-800/[0.06] blur-[100px]" />
      </div>

      <div className="relative max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
        {/* ── HERO ── */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center text-center gap-4 mb-14"
        >
          <motion.div variants={fadeInUp}>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium">
              <Sparkles className="w-3.5 h-3.5" />
              Settings
            </span>
          </motion.div>

          <motion.h1
            variants={fadeInUp}
            className="text-4xl sm:text-5xl font-bold tracking-tight text-white"
          >
            Personalize Aria
          </motion.h1>

          <motion.p
            variants={fadeInUp}
            className="text-lg text-slate-400 leading-relaxed max-w-lg"
          >
            Customize your Aria experience. All settings are saved to your
            browser and persist across sessions.
          </motion.p>
        </motion.div>

        {/* ── SETTINGS PANEL ── */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="bg-slate-900/60 border border-white/[0.08] rounded-2xl p-8 shadow-[0_8px_40px_-12px_rgba(0,0,0,0.5)]"
        >
          {/* Group 1 — Display Name */}
          <motion.div variants={fadeInUp} className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center flex-shrink-0">
                <User className="w-4 h-4 text-blue-400" />
              </div>
              <div>
                <p className="text-sm font-semibold text-white">
                  Aria&apos;s display name
                </p>
                <p className="text-xs text-slate-500">
                  This name appears in the chat header and message bubbles.
                </p>
              </div>
            </div>
            <div className="flex flex-col gap-1.5">
              <input
                type="text"
                value={ariaName}
                maxLength={20}
                onChange={(e) => setAriaName(e.target.value)}
                placeholder="Enter a name…"
                className="w-full bg-slate-800 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              />
              <p className="text-xs text-slate-500 text-right">
                {ariaName.length} / 20
              </p>
            </div>
          </motion.div>

          <div className="border-t border-white/[0.06] my-7" />

          {/* Group 2 — Avatar Color */}
          <motion.div variants={fadeInUp} className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center flex-shrink-0">
                <Palette className="w-4 h-4 text-blue-400" />
              </div>
              <div>
                <p className="text-sm font-semibold text-white">Avatar accent color</p>
                <p className="text-xs text-slate-500">
                  Choose the color used for Aria&apos;s avatar and accent elements.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 flex-wrap">
              {PRESET_COLORS.map((color) => (
                <button
                  key={color}
                  onClick={() => setAvatarColor(color)}
                  aria-label={`Select color ${color}`}
                  style={{ backgroundColor: color }}
                  className={`w-10 h-10 rounded-full transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
                    avatarColor === color
                      ? "ring-2 ring-white ring-offset-2 ring-offset-slate-900 scale-110"
                      : "hover:scale-105 opacity-80 hover:opacity-100"
                  }`}
                />
              ))}
            </div>
            <p className="text-xs text-slate-400 font-mono">{avatarColor}</p>
          </motion.div>

          <div className="border-t border-white/[0.06] my-7" />

          {/* Group 3 — Response Speed */}
          <motion.div variants={fadeInUp} className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center flex-shrink-0">
                <Zap className="w-4 h-4 text-blue-400" />
              </div>
              <div>
                <p className="text-sm font-semibold text-white">Response speed</p>
                <p className="text-xs text-slate-500">
                  Controls how long Aria waits before showing a reply (simulates
                  thinking time).
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 flex-wrap">
              {SPEED_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => setResponseSpeed(opt.value)}
                  className={`px-5 py-2.5 rounded-xl border text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
                    responseSpeed === opt.value
                      ? "bg-blue-600 border-blue-600 text-white"
                      : "bg-slate-800 border-white/10 text-slate-400 hover:border-white/20"
                  }`}
                >
                  <span className="block">{opt.label}</span>
                  <span className="block text-xs opacity-70 mt-0.5">{opt.desc}</span>
                </button>
              ))}
            </div>
          </motion.div>

          <div className="border-t border-white/[0.06] my-7" />

          {/* Group 4 — Dark Mode */}
          <motion.div variants={fadeInUp} className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center flex-shrink-0">
                {darkMode ? (
                  <Moon className="w-4 h-4 text-blue-400" />
                ) : (
                  <Sun className="w-4 h-4 text-blue-400" />
                )}
              </div>
              <div>
                <p className="text-sm font-semibold text-white">Dark mode</p>
                <p className="text-xs text-slate-500">
                  Toggle between dark and light interface themes. (Demo — the
                  app is dark by default.)
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <button
                onClick={() => setDarkMode((prev) => !prev)}
                aria-label="Toggle dark mode"
                className={`relative w-12 h-6 rounded-full transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
                  darkMode ? "bg-blue-600" : "bg-slate-700"
                }`}
              >
                <span
                  className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform duration-200 ${
                    darkMode ? "translate-x-6" : "translate-x-0.5"
                  }`}
                />
              </button>
              <span className="text-sm text-slate-400">
                {darkMode ? "Dark" : "Light"}
              </span>
            </div>
          </motion.div>
        </motion.div>

        {/* ── ACTION BUTTONS ── */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          animate="visible"
          className="flex items-center justify-between gap-4 mt-6"
        >
          <button
            onClick={handleReset}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-white/10 bg-transparent text-slate-400 hover:text-white hover:border-white/20 text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
          >
            <RotateCcw className="w-4 h-4" />
            Reset to defaults
          </button>

          <button
            onClick={handleSave}
            className={`inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
              saved
                ? "bg-green-600 hover:bg-green-500 text-white shadow-[0_0_16px_rgba(22,163,74,0.4)]"
                : "bg-blue-600 hover:bg-blue-500 text-white shadow-[0_0_16px_rgba(37,99,235,0.4)] hover:shadow-[0_0_24px_rgba(37,99,235,0.6)]"
            }`}
          >
            {saved ? (
              <>
                <Check className="w-4 h-4" />
                Saved!
              </>
            ) : (
              <>
                <Save className="w-4 h-4" />
                Save settings
              </>
            )}
          </button>
        </motion.div>

        {/* ── PREVIEW SECTION ── */}
        <motion.div
          variants={scaleIn}
          initial="hidden"
          animate="visible"
          className="mt-10"
        >
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-500 mb-3">
            Preview
          </p>
          <div className="bg-slate-900/60 border border-white/[0.08] rounded-2xl p-6 shadow-[0_4px_24px_-8px_rgba(0,0,0,0.4)]">
            {/* Mini chat header mockup */}
            <div className="flex items-center gap-3">
              {/* Avatar */}
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 shadow-lg transition-colors duration-300"
                style={{ backgroundColor: avatarColor }}
              >
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              {/* Name + status */}
              <div className="flex flex-col">
                <span className="text-sm font-semibold text-white leading-tight">
                  {ariaName || "Aria"}
                </span>
                <span className="flex items-center gap-1.5 text-xs text-slate-400">
                  <span className="w-2 h-2 rounded-full bg-green-400 inline-block animate-pulse" />
                  Online
                </span>
              </div>
            </div>

            {/* Mini message bubbles */}
            <div className="mt-5 flex flex-col gap-3">
              <div className="flex justify-start">
                <div className="max-w-[75%] px-4 py-2.5 rounded-2xl rounded-bl-sm bg-slate-800 border border-white/[0.08] text-slate-200 text-sm">
                  Hi! I&apos;m {ariaName || "Aria"}. How can I help you today?
                </div>
              </div>
              <div className="flex justify-end">
                <div
                  className="max-w-[75%] px-4 py-2.5 rounded-2xl rounded-br-sm text-white text-sm"
                  style={{ backgroundColor: avatarColor }}
                >
                  Tell me something interesting!
                </div>
              </div>
              <div className="flex justify-start">
                <div className="max-w-[75%] px-4 py-2.5 rounded-2xl rounded-bl-sm bg-slate-800 border border-white/[0.08] text-slate-200 text-sm">
                  Did you know that honey never spoils? Archaeologists have found
                  3,000-year-old honey in Egyptian tombs that was still edible!
                </div>
              </div>
            </div>

            {/* Speed badge */}
            <div className="mt-4 pt-4 border-t border-white/[0.06] flex items-center gap-2">
              <Zap className="w-3.5 h-3.5 text-blue-400" />
              <span className="text-xs text-slate-500">
                Response speed:{" "}
                <span className="text-slate-300 font-medium capitalize">
                  {responseSpeed}
                </span>
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
