import React from "react";
import { motion } from "framer-motion";
import { TextGenerateEffect } from "./ui/TextGenerateEffect";

const courses = [
  "Artificial Intelligence",
  "Compiler",
  "Computer Network",
  "Cyber Security",
  "Data Structures & Algorithms",
  "Database Management Systems",
  "Deep Learning",
  "Discrete Mathematics",
  "Formal Language and Automata Theory",
  "Internet of Things",
  "Machine Learning",
  "Object-Oriented Programming",
  "Operating System",
  "Optimization Techniques",
  "Programming and Data Structures",
  "Web Development",
];

const Coursework = () => (
  <section id="coursework" className="w-full py-16 flex flex-col items-center justify-center scroll-mt-24">
    <TextGenerateEffect words="Relevant Courseworks" className="text-4xl md:text-5xl text-center mb-10" />
    <div className="grid md:grid-cols-3 gap-8 w-full max-w-5xl">
      {courses.map((course, idx) => (
        <motion.div
          key={idx}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.3, delay: idx * 0.04 }}
          className="bg-white/[0.03] border border-white/10 hover:border-purple-400/40 rounded-2xl p-5 transition-colors duration-300 text-center"
        >
          <span className="text-lg font-semibold text-blue-300">{course}</span>
        </motion.div>
      ))}
    </div>
  </section>
);

export default Coursework; 