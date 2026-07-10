"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { fadeInUp, fadeIn, staggerContainer, scaleIn } from "@/lib/motion";
import { Sparkles, Zap, Lock, Globe, Brain, MessageCircle } from 'lucide-react';

const features = [
  {
    icon: Brain,
    key: "features.item1",
    size: "large",
  },
  {
    icon: Zap,
    key: "features.item2",
    size: "small",
  },
  {
    icon: Lock,
    key: "features.item3",
    size: "small",
  },
  {
    icon: Globe,
    key: "features.item4",
    size: "small",
  },
  {
    icon: MessageCircle,
    key: "features.item5",
    size: "large",
  },
];

export default function FeaturesSection() {
  const t = useTranslations();

  return (
    <section id="features" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 right-0 w-[500px] h-[500px] rounded-full bg-blue-600/5 blur-[100px]" />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="flex flex-col gap-16"
        >
          {/* Section header */}
          <motion.div variants={fadeInUp} className="max-w-2xl">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold uppercase tracking-widest mb-4">
              <Sparkles className="w-3 h-3" />
              {t("features.label")}
            </span>
            <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-white text-balance leading-tight mb-4">
              {t("features.title")}
            </h2>
            <p className="text-lg text-slate-400 leading-relaxed">
              {t("features.subtitle")}
            </p>
          </motion.div>

          {/* Bento grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Large card — spans 2 cols */}
            <motion.div
              variants={scaleIn}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="md:col-span-2 group relative rounded-2xl bg-slate-900/60 border border-white/[0.08] p-8 overflow-hidden shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.3)] hover:border-blue-500/20 transition-all duration-300"
            >
              <div className="absolute top-0 right-0 w-48 h-48 rounded-full bg-blue-600/8 blur-[60px] pointer-events-none" />
              <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mb-6 group-hover:bg-blue-500/20 transition-colors duration-300">
                <Brain className="w-6 h-6 text-blue-400" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">
                {t("features.item1.title")}
              </h3>
              <p className="text-slate-400 leading-relaxed">
                {t("features.item1.desc")}
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {["GPT-4o", "Claude 3.5", "Gemini Pro"].map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-slate-400 font-mono"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Small card */}
            <motion.div
              variants={scaleIn}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="group relative rounded-2xl bg-slate-900/60 border border-white/[0.08] p-8 overflow-hidden shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.3)] hover:border-blue-500/20 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mb-6 group-hover:bg-blue-500/20 transition-colors duration-300">
                <Zap className="w-6 h-6 text-blue-400" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">
                {t("features.item2.title")}
              </h3>
              <p className="text-slate-400 leading-relaxed">
                {t("features.item2.desc")}
              </p>
            </motion.div>

            {/* Small card */}
            <motion.div
              variants={scaleIn}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="group relative rounded-2xl bg-slate-900/60 border border-white/[0.08] p-8 overflow-hidden shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.3)] hover:border-blue-500/20 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mb-6 group-hover:bg-blue-500/20 transition-colors duration-300">
                <Lock className="w-6 h-6 text-blue-400" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">
                {t("features.item3.title")}
              </h3>
              <p className="text-slate-400 leading-relaxed">
                {t("features.item3.desc")}
              </p>
            </motion.div>

            {/* Large card — spans 2 cols */}
            <motion.div
              variants={scaleIn}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="md:col-span-2 group relative rounded-2xl bg-slate-900/60 border border-white/[0.08] p-8 overflow-hidden shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.3)] hover:border-blue-500/20 transition-all duration-300"
            >
              <div className="absolute bottom-0 left-0 w-48 h-48 rounded-full bg-blue-600/8 blur-[60px] pointer-events-none" />
              <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mb-6 group-hover:bg-blue-500/20 transition-colors duration-300">
                <MessageCircle className="w-6 h-6 text-blue-400" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">
                {t("features.item5.title")}
              </h3>
              <p className="text-slate-400 leading-relaxed">
                {t("features.item5.desc")}
              </p>
              <div className="mt-6 grid grid-cols-3 gap-3">
                {[
                  { label: t("features.stat1_label"), value: t("features.stat1_value") },
                  { label: t("features.stat2_label"), value: t("features.stat2_value") },
                  { label: t("features.stat3_label"), value: t("features.stat3_value") },
                ].map((stat) => (
                  <div key={stat.label} className="rounded-xl bg-white/5 border border-white/8 p-3 text-center">
                    <div className="text-2xl font-bold text-blue-400">{stat.value}</div>
                    <div className="text-xs text-slate-500 mt-1">{stat.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Small card */}
            <motion.div
              variants={scaleIn}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="group relative rounded-2xl bg-slate-900/60 border border-white/[0.08] p-8 overflow-hidden shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.3)] hover:border-blue-500/20 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mb-6 group-hover:bg-blue-500/20 transition-colors duration-300">
                <Globe className="w-6 h-6 text-blue-400" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">
                {t("features.item4.title")}
              </h3>
              <p className="text-slate-400 leading-relaxed">
                {t("features.item4.desc")}
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
