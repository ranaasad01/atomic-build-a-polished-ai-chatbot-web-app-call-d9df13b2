"use client";

import { useTranslations } from "next-intl";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { fadeInUp, staggerContainer, slideInRight } from "@/lib/motion";
import { Sparkles, Send, ArrowRight } from 'lucide-react';
import Link from "next/link";

interface Message {
  id: number;
  role: "user" | "aria";
  text: string;
}

const QUICK_REPLIES = [
  "What can you help me with?",
  "Write me a short poem about the ocean.",
  "Explain quantum computing simply.",
  "Help me draft a professional email.",
];

const ARIA_RESPONSES: Record<string, string> = {
  "What can you help me with?":
    "I can help with writing, research, coding, brainstorming, summarizing documents, answering questions, and much more. Think of me as a knowledgeable collaborator available 24/7.",
  "Write me a short poem about the ocean.":
    "The tide pulls secrets from the shore,\nWhispers of worlds we can't ignore.\nSalt and silence, deep and wide,\nThe ocean keeps what hearts confide.",
  "Explain quantum computing simply.":
    "Classical computers use bits (0 or 1). Quantum computers use qubits, which can be 0, 1, or both at once (superposition). This lets them solve certain problems exponentially faster than any classical machine.",
  "Help me draft a professional email.":
    "Of course! Just tell me the recipient, the purpose, and the tone you want (formal, friendly, concise), and I'll draft a polished email for you right away.",
};

const DEFAULT_RESPONSE =
  "That's a great question. I'm here to help you think through it. Could you share a bit more context so I can give you the most useful answer?";

const ariaBubble =
  "bg-slate-800 border border-white/[0.08] text-slate-200 rounded-bl-sm";
const userBubble = "bg-blue-600 text-white rounded-br-sm";

export default function ChatDemoSection() {
  const t = useTranslations();
  const [messages, setMessages] = useState<Message[]>([
    { id: 0, role: "aria", text: t("chat.greeting") },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  function sendMessage(text: string) {
    if (!text.trim() || isTyping) return;
    const userMsg: Message = { id: Date.now(), role: "user", text: text.trim() };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    setTimeout(() => {
      const reply = ARIA_RESPONSES[text.trim()] ?? DEFAULT_RESPONSE;
      setMessages((prev) => [
        ...prev,
        { id: Date.now() + 1, role: "aria", text: reply },
      ]);
      setIsTyping(false);
    }, 1200);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    sendMessage(input);
  }

  return (
    <section id="chat" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-0 w-[500px] h-[500px] rounded-full bg-blue-600/5 blur-[100px]" />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left copy */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="flex flex-col gap-6"
          >
            <motion.div variants={fadeInUp}>
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold uppercase tracking-widest mb-4">
                <Sparkles className="w-3 h-3" />
                {t("chat.label")}
              </span>
              <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-white text-balance leading-tight mb-4">
                {t("chat.title")}
              </h2>
              <p className="text-lg text-slate-400 leading-relaxed">
                {t("chat.subtitle")}
              </p>
            </motion.div>

            <motion.ul variants={staggerContainer} className="flex flex-col gap-3 mt-2">
              {[t("chat.bullet1"), t("chat.bullet2"), t("chat.bullet3")].map((item) => (
                <motion.li
                  key={item}
                  variants={fadeInUp}
                  className="flex items-start gap-3 text-slate-300"
                >
                  <span className="mt-1 w-5 h-5 rounded-full bg-blue-500/20 border border-blue-500/30 flex items-center justify-center flex-shrink-0">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                  </span>
                  {item}
                </motion.li>
              ))}
            </motion.ul>

            <motion.div variants={fadeInUp}>
              <Link
                href="#chat"
                className="group inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 font-semibold transition-colors duration-200"
              >
                {t("chat.link")}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
              </Link>
            </motion.div>
          </motion.div>

          {/* Right live demo */}
          <motion.div
            variants={slideInRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="rounded-2xl bg-slate-900/80 border border-white/[0.08] shadow-[0_8px_48px_rgba(0,0,0,0.5)] overflow-hidden flex flex-col"
            style={{ minHeight: "480px", maxHeight: "560px" }}
          >
            {/* Header */}
            <div className="flex items-center gap-3 px-5 py-4 border-b border-white/[0.08] bg-slate-900/60">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <div>
                <p className="text-sm font-semibold text-white">Aria</p>
                <p className="text-xs text-green-400 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400 inline-block" />
                  {t("chat.online")}
                </p>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-5 flex flex-col gap-3">
              <AnimatePresence initial={false}>
                {messages.map((msg) => (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    className={msg.role === "user" ? "flex items-end gap-2 flex-row-reverse" : "flex items-end gap-2"}
                  >
                    {msg.role === "aria" && (
                      <div className="w-6 h-6 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center flex-shrink-0 mb-0.5">
                        <Sparkles className="w-3 h-3 text-white" />
                      </div>
                    )}
                    <div
                      className={
                        "max-w-[75%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed whitespace-pre-line " +
                        (msg.role === "aria" ? ariaBubble : userBubble)
                      }
                    >
                      {msg.text}
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>

              {isTyping && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-end gap-2"
                >
                  <div className="w-6 h-6 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center flex-shrink-0">
                    <Sparkles className="w-3 h-3 text-white" />
                  </div>
                  <div className="bg-slate-800 border border-white/[0.08] rounded-2xl rounded-bl-sm px-4 py-3 flex items-center gap-1">
                    {[0, 1, 2].map((i) => (
                      <span
                        key={i}
                        className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce"
                        style={{ animationDelay: i * 0.15 + "s" }}
                      />
                    ))}
                  </div>
                </motion.div>
              )}
              <div ref={bottomRef} />
            </div>

            {/* Quick replies */}
            <div className="px-4 pt-2 pb-1 flex gap-2 overflow-x-auto">
              {QUICK_REPLIES.map((qr) => (
                <button
                  key={qr}
                  onClick={() => sendMessage(qr)}
                  disabled={isTyping}
                  className="flex-shrink-0 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs text-slate-400 hover:text-white hover:bg-white/10 hover:border-white/20 transition-all duration-200 disabled:opacity-40"
                >
                  {qr}
                </button>
              ))}
            </div>

            {/* Input */}
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-3 px-4 py-4 border-t border-white/[0.08]"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={t("chat.placeholder")}
                disabled={isTyping}
                className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all duration-200 disabled:opacity-50"
              />
              <button
                type="submit"
                disabled={!input.trim() || isTyping}
                className="w-10 h-10 rounded-xl bg-blue-600 hover:bg-blue-500 flex items-center justify-center text-white transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
