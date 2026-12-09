import React from "react";
import { motion } from "framer-motion";
import { TextGenerateEffect } from "./ui/TextGenerateEffect";
import { FaUniversity, FaSchool } from "react-icons/fa";

const educationData = [
  {
    degree: "B.Tech in Computer Science Engineering",
    institution: "IIT Patna",
    year: "2023 - 2027",
    details:
      "Relevant Courseworks: Data Structures & Algorithms, Artificial Intelligence, DBMS, Operating System, Computer Network. CGPA: 7.79/10.",
    icon: <FaUniversity className="text-3xl text-purple-300 mb-2" />,
  },

  {
    degree: "Higher Secondary School",
    institution: "DAV School, Lakheri",
    year: "2021 - 2022",
    details: (
      <>
        PCM, English, Physical Education.
        <br />
        Percentage: 95.8%.
      </>
    ),
    icon: <FaSchool className="text-3xl text-blue-300 mb-2" />,
  },

  {
    degree: "High School",
    institution: "DAV School, Lakheri",
    year: "2019 - 2020",
    details: (
      <>
        Science, Maths, English, Social Science, Hindi.
        <br />
        Percentage: 94.5%.
      </>
    ),
    icon: <FaSchool className="text-3xl text-blue-300 mb-2" />,
  },
];

const Education = () => {
  return (
    <section
      id="education"
      className="w-full py-16 flex flex-col items-center justify-center scroll-mt-24"
    >
      <h2 className="heading mb-12">Education</h2>
      <div className="grid md:grid-cols-3 gap-6 w-full max-w-5xl">
        {educationData.map((edu, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: idx * 0.1 }}
            className="bg-gradient-to-b from-white/[0.06] to-white/[0.02] border border-white/10 hover:border-purple-400/40 rounded-2xl p-6 transition-colors duration-300 flex flex-col items-center text-center"
          >
            {edu.icon}
            <h3 className="text-lg font-semibold text-white mb-1">
              {edu.degree}
            </h3>
            <div className="text-purple-300 text-sm font-medium mb-1">
              {edu.institution}
            </div>
            <div className="text-gray-400 text-xs mb-3">{edu.year}</div>
            <div className="text-gray-300 text-sm leading-relaxed">{edu.details}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Education;
