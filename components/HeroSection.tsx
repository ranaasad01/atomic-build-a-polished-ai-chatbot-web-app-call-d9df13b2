"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { fadeInUp, fadeIn, staggerContainer, scaleIn } from "@/lib/motion";
import { Sparkles, ArrowRight, Star } from 'lucide-react';
import Link from "next/link";

const gridStyle = {
  backgroundImage:
    "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
  backgroundSize: "60px 60px",
};

const avatars = [
  "/images/user-avatar-woman-smiling.jpg",
  "/images/user-avatar-man-professional.jpg",
  "/images/user-avatar-woman-casual.jpg",
  "/images/user-avatar-man-glasses.jpg",
];

export default function HeroSection() {
  const t = useTranslations();

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-blue-600/10 blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] rounded-full bg-blue-800/[0.08] blur-[100px]" />
        <div className="absolute inset-0 opacity-[0.03]" style={gridStyle} />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center text-center gap-8"
        >
          <motion.div variants={fadeInUp}>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium">
              <Sparkles className="w-3.5 h-3.5" />
              {t("hero.badge")}
            </span>
          </motion.div>

          <motion.h1
            variants={fadeInUp}
            className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white text-balance leading-[1.08]"
          >
            {t("hero.headline1")}{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-600">
              {t("hero.headline2")}
            </span>{" "}
            {t("hero.headline3")}
          </motion.h1>

          <motion.p
            variants={fadeInUp}
            className="max-w-2xl text-lg sm:text-xl text-slate-400 leading-relaxed text-pretty"
          >
            {t("hero.subtext")}
          </motion.p>

          <motion.div
            variants={fadeInUp}
            className="flex flex-col sm:flex-row items-center gap-4"
          >
            <Link
              href="#chat"
              className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-base transition-all duration-300 shadow-[0_0_20px_rgba(37,99,235,0.4)] hover:shadow-[0_0_32px_rgba(37,99,235,0.6)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              {t("hero.cta_primary")}
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
            </Link>
            <Link
              href="#features"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-slate-300 hover:text-white font-semibold text-base transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              {t("hero.cta_secondary")}
            </Link>
          </motion.div>

          <motion.div
            variants={fadeIn}
            className="flex flex-col sm:flex-row items-center gap-4 pt-2"
          >
            <div className="flex -space-x-2">
              {avatars.map((src, i) => (
                <img
                  key={i}
                  src={src}
                  alt="Aria user"
                  className="w-8 h-8 rounded-full border-2 border-slate-950 object-cover"
                />
              ))}
            </div>
            <div className="flex items-center gap-1.5">
              <div className="flex items-center gap-0.5">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <span className="text-sm text-slate-400">{t("hero.social_proof")}</span>
            </div>
          </motion.div>

          <motion.div
            variants={scaleIn}
            className="w-full max-w-3xl mt-6 rounded-2xl overflow-hidden border border-white/10 shadow-[0_8px_64px_rgba(0,0,0,0.6)] bg-slate-900/80 backdrop-blur-sm"
          >
            <div className="flex items-center gap-2 px-4 py-3 border-b border-white/10 bg-slate-900/60">
              <span className="w-3 h-3 rounded-full bg-red-500/70" />
              <span className="w-3 h-3 rounded-full bg-yellow-500/70" />
              <span className="w-3 h-3 rounded-full bg-green-500/70" />
              <span className="ml-3 text-xs text-slate-500 font-mono">aria.ai</span>
            </div>
            <div className="p-6 flex flex-col gap-4">
              <div className="flex items-start gap-3">
                <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center flex-shrink-0">
                  <Sparkles className="w-3.5 h-3.5 text-white" />
                </div>
                <div className="bg-slate-800/80 border border-white/[0.08] rounded-2xl rounded-tl-sm px-4 py-3 text-sm text-slate-200 max-w-sm text-left leading-relaxed">
                  {t("hero.demo_message_aria")}
                </div>
              </div>
              <div className="flex items-start gap-3 flex-row-reverse">
                <div className="w-7 h-7 rounded-full bg-slate-700 border border-white/10 flex items-center justify-center flex-shrink-0 text-xs font-semibold text-slate-300">
                  U
                </div>
                <div className="bg-blue-600/20 border border-blue-500/20 rounded-2xl rounded-tr-sm px-4 py-3 text-sm text-slate-200 max-w-sm text-left leading-relaxed">
                  {t("hero.demo_message_user")}
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center flex-shrink-0">
                  <Sparkles className="w-3.5 h-3.5 text-white" />
                </div>
                <div className="bg-slate-800/80 border border-white/[0.08] rounded-2xl rounded-tl-sm px-4 py-3 text-sm text-slate-200 max-w-md text-left leading-relaxed">
                  {t("hero.demo_message_aria2")}
                </div>
              </div>
              <div className="flex items-center gap-2 pl-10">
                <span className="text-xs text-slate-500">{t("hero.demo_typing")}</span>
                <span className="flex gap-1">
                  {[0, 1, 2].map((i) => (
                    <span
                      key={i}
                      className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-bounce"
                      style={{ animationDelay: i * 0.15 + "s" }}
                    />
                  ))}
                </span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
