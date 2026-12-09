import React from "react";
import { motion } from "framer-motion";

const achievements = [
  { title: "Inter IIT Cultural Meet Gold Medalist", description: "Secured 1st place in IICM Culinary Club." },
  { title: "Secured All India Rank (AIR) 5229 in JEE Advanced", description: "Ranked in the top 3%." },
  { title: "Pupil with a rating of 1373 on Codeforces", description: "Solved over 550 problems on Codeforces." },
];

const Achievements = () => (
  <section id="achievements" className="w-full py-16 flex flex-col items-center justify-center scroll-mt-24">
    <h2 className="heading mb-12">Achievements &amp; Awards</h2>
    <div className="grid md:grid-cols-3 gap-6 w-full max-w-5xl">
      {achievements.map((ach, idx) => (
        <motion.div
          key={idx}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, delay: idx * 0.1 }}
          className="bg-gradient-to-b from-white/[0.06] to-white/[0.02] border border-white/10 hover:border-purple-400/40 rounded-2xl p-6 transition-colors duration-300"
        >
          <h3 className="text-lg font-semibold text-white mb-2">{ach.title}</h3>
          <p className="text-gray-300 text-sm leading-relaxed">{ach.description}</p>
        </motion.div>
      ))}
    </div>
  </section>
);

export default Achievements; 