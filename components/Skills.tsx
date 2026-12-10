import React from "react";
import { motion } from "framer-motion";
import { TextGenerateEffect } from "./ui/TextGenerateEffect";

const skillCategories = [
  {
    category: "Programming Languages",
    items: ["Go", "Python", "C++", "C", "SQL", "JavaScript", "HTML", "CSS"],
  },
  {
    category: "Core CS & Networking",
    items: [
      "Data Structures & Algorithms",
      "DBMS",
      "Computer Networks",
      "Routing Protocols",
      "OOP",
      "Operating Systems",
      "Internet of Things",
    ],
  },
  {
    category: "Databases",
    items: ["MySQL", "Cloud Spanner", "Relational Database Design"],
  },
  {
    category: "Cloud, DevOps & Build Systems",
    items: [
      "Google Cloud Build",
      "Google Cloud Platform",
      "Pantheon Artifact Registry",
      "Docker",
      "CI/CD",
    ],
  },
  {
    category: "Development, Frameworks & Tooling",
    items: [
      "Protocol Buffers (Proto)",
      "TextProto",
      "Dockerfile",
      "YAML",
      "Git",
      "GitHub",
      "Bash",
      "React",
      "Node.js",
      "Linux (Ubuntu)",
    ],
  },
  {
    category: "AI, ML & Agentic AI",
    items: [
      "TensorFlow",
      "PyTorch",
      "NumPy",
      "Pandas",
      "Time-Series Analysis",
      "Scikit-learn",
      "XGBoost",
      "Reinforcement Learning",
      "Agentic AI",
      "Generative AI",
      "Pattern Recognition",
      "AI-assisted Development",
    ],
  },
  {
    category: "Soft Skills",
    items: [
      "Leadership",
      "Public Speaking",
      "Teamwork",
      "Creative Writing",
      "Perseverance",
    ],
  },
];

const Skills = () => (
  <section id="skills" className="w-full py-16 flex flex-col items-center justify-center scroll-mt-24">
    <TextGenerateEffect words="Skills & Technologies" className="text-4xl md:text-5xl text-center mb-12" />
    <div className="grid md:grid-cols-2 gap-6 w-full max-w-5xl">
      {skillCategories.map((group, idx) => (
        <motion.div
          key={group.category}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.35, delay: idx * 0.05 }}
          className="rounded-2xl bg-white/[0.03] border border-white/10 hover:border-purple-400/40 p-6 transition-colors duration-300"
        >
          <h3 className="text-sm font-semibold uppercase tracking-wider text-purple-300 mb-4">
            {group.category}
          </h3>
          <div className="flex flex-wrap gap-2">
            {group.items.map((skill) => (
              <span
                key={skill}
                className="px-3 py-1.5 rounded-lg bg-white/[0.05] border border-white/10 text-gray-200 text-sm font-medium hover:border-purple-400/50 hover:text-white transition-colors duration-200"
              >
                {skill}
              </span>
            ))}
          </div>
        </motion.div>
      ))}
    </div>
  </section>
);

export default Skills; 