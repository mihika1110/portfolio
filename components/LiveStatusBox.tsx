import React from "react";
import { motion } from "framer-motion";
import { TextGenerateEffect } from "./ui/TextGenerateEffect";

const statuses = [
  { label: "Currently Learning", value: "System Design" },
  { label: "Looking For", value: "6 Months Internship Opportunities", hasBlinkingDot: true },
];

const LiveStatusBox = () => (
  <section id="live-status" className="w-full py-16 flex flex-col items-center justify-center scroll-mt-24">
    <TextGenerateEffect words="Live Status" className="text-4xl md:text-5xl text-center mb-10" />
    <div className="flex flex-wrap gap-8 justify-center max-w-4xl">
      {statuses.map((status, idx) => (
        <motion.div
          key={idx}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.35, delay: idx * 0.1 }}
          className="px-8 py-6 rounded-2xl bg-white/[0.03] text-white font-medium transition-colors duration-300 border border-white/10 hover:border-purple-400/40 text-center relative"
        >
          <div className="text-xs uppercase tracking-wider text-purple-300 mb-1.5 flex items-center justify-center gap-2">
            {status.hasBlinkingDot && (
              <span className="inline-block w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
            )}
            {status.label}
          </div>
          <div className="text-lg font-semibold text-white">{status.value}</div>
        </motion.div>
      ))}
    </div>
  </section>
);

export default LiveStatusBox; 