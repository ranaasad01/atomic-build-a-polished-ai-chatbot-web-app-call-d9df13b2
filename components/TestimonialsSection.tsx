"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer, scaleIn } from "@/lib/motion";
import { Star, Sparkles } from 'lucide-react';

const testimonials = [
  {
    name: "Sarah Chen",
    role: "Product Designer at Figma",
    avatar: "/images/testimonial-sarah-chen-designer.jpg",
    quote:
      "Aria has completely changed how I approach research. I can go from a vague idea to a fully structured brief in minutes. It feels like having a brilliant creative partner on call.",
    stars: 5,
  },
  {
    name: "Marcus Webb",
    role: "Senior Engineer at Stripe",
    avatar: "/images/testimonial-marcus-webb-engineer.jpg",
    quote:
      "I use Aria every day for code reviews, documentation, and debugging. The responses are precise and it actually understands context across a long conversation.",
    stars: 5,
  },
  {
    name: "Priya Nair",
    role: "Founder, Bloom Studio",
    avatar: "/images/testimonial-priya-nair-founder.jpg",
    quote:
      "Running a small studio means wearing every hat. Aria handles my first drafts, client emails, and market research so I can focus on the work that actually matters.",
    stars: 5,
  },
  {
    name: "James Okafor",
    role: "PhD Researcher, MIT",
    avatar: "/images/testimonial-james-okafor-researcher.jpg",
    quote:
      "The depth of Aria's knowledge is remarkable. It helps me synthesize papers, spot gaps in my arguments, and explain complex ideas to a general audience.",
    stars: 5,
  },
  {
    name: "Lena Hoffmann",
    role: "Content Lead at Notion",
    avatar: "/images/testimonial-lena-hoffmann-content.jpg",
    quote:
      "Our whole content team adopted Aria within a week. The quality of the output is consistently high, and it adapts to our brand voice without constant prompting.",
    stars: 5,
  },
];

export default function TestimonialsSection() {
  const t = useTranslations();

  return (
    <section id="about" className="relative py-24 md:py-32 overflow-hidden bg-slate-900/30">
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
              {t("testimonials.label")}
            </span>
            <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-white text-balance leading-tight mb-4">
              {t("testimonials.title")}
            </h2>
            <p className="text-lg text-slate-400 leading-relaxed">
              {t("testimonials.subtitle")}
            </p>
          </motion.div>

          {/* Cards — asymmetric masonry-style layout */}
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
            {testimonials.map((item, i) => (
              <motion.div
                key={item.name}
                variants={scaleIn}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="break-inside-avoid rounded-2xl bg-slate-900/80 border border-white/[0.08] p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.3)] hover:border-blue-500/20 transition-all duration-300"
              >
                <div className="flex items-center gap-0.5 mb-4">
                  {[0, 1, 2, 3, 4].map((s) => (
                    <Star key={s} className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-slate-300 text-sm leading-relaxed mb-5">
                  &ldquo;{item.quote}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <img
                    src={item.avatar}
                    alt={item.name}
                    className="w-9 h-9 rounded-full object-cover border border-white/10"
                  />
                  <div>
                    <p className="text-sm font-semibold text-white">{item.name}</p>
                    <p className="text-xs text-slate-500">{item.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Stats row */}
          <motion.div
            variants={staggerContainer}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4"
          >
            {[
              { value: "50K+", label: t("testimonials.stat1") },
              { value: "4.9", label: t("testimonials.stat2") },
              { value: "120+", label: t("testimonials.stat3") },
              { value: "99.9%", label: t("testimonials.stat4") },
            ].map((stat) => (
              <motion.div
                key={stat.label}
                variants={fadeInUp}
                className="rounded-2xl bg-slate-900/60 border border-white/[0.08] p-6 text-center"
              >
                <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
                <div className="text-sm text-slate-500">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
