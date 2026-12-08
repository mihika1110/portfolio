import React from "react";
import { motion } from "framer-motion";
import { TextGenerateEffect } from "./ui/TextGenerateEffect";

const positions = [
  {
    title: "Placement Coordinator",
    org: "CCDC, IIT Patna",
    year: "2026-Present",
    desc: "Coordinate campus placement drives, liaise with recruiters, and support students throughout the placement process at IIT Patna.",
  },
  {
    title: "Advisory, Web Development Committee",
    org: "HoSCA, IIT Patna",
    year: "2026-Present",
    desc: "Contributed to the development of a centralized website that serves as a hub for all IIT Patna clubs, showcasing their activities, events, and members for better user engagement.",
  },
  {
    title: "Advisory, Media & Public Relations",
    org: "Anwesha, IIT Patna",
    year: "2026-Present",
    desc: "Oversee media coverage and public relations for Anwesha, IIT Patna’s annual cultural festival. Responsible for drafting press releases, building relationships with media outlets, promoting events via social media, and ensuring maximum visibility through interviews, coverage, and strategic campaigns.",
  },
  {
    title: "Advisory, Hospitality & Logistics Committee",
    org: "TEDxIITPatna",
    year: "2025-Present",
    desc: "Ensured a safe and seamless experience for guest speakers at TEDx IIT Patna by managing travel arrangements, accommodation, and on-site logistics, ensuring that all requirements were met for a smooth event experience.",
  },
];

const PositionOfResponsibilities = () => (
  <section
    id="positions"
    className="w-full py-16 flex flex-col items-center justify-center scroll-mt-24"
  >
    <TextGenerateEffect
      words="Positions of Responsibility"
      className="text-4xl md:text-5xl text-center mb-10"
    />
    <div className="grid md:grid-cols-2 gap-6 w-full max-w-5xl">
      {positions.map((pos, idx) => (
        <motion.div
          key={idx}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, delay: idx * 0.1 }}
          className="bg-gradient-to-b from-white/[0.06] to-white/[0.02] border border-white/10 hover:border-purple-400/40 rounded-2xl p-6 transition-colors duration-300 flex flex-col justify-between"
        >
          <div>
            <div className="flex items-start justify-between gap-3 mb-2">
              <h3 className="text-lg font-semibold text-white">
                {pos.title}
              </h3>
              <span className="shrink-0 px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-500/10 text-purple-300 border border-purple-500/20">
                {pos.year}
              </span>
            </div>
            <div className="text-purple-300 text-sm font-medium mb-3">{pos.org}</div>
            <p className="text-gray-300 text-sm leading-relaxed">{pos.desc}</p>
          </div>
        </motion.div>
      ))}
    </div>
  </section>
);

export default PositionOfResponsibilities;
