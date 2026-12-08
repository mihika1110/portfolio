import React from "react";

const experienceData = [
  {
    title: "Software Engineer Intern",
    company: "Google",
    year: "May 2026 - August 2026",
    description: (
      <ul className="list-disc list-inside space-y-1.5 mt-2">
        <li>
          Scaled open-source build infrastructure by implementing a dev-to-prod promotion pipeline, leveraging Google Cloud Build to automate secure Docker image creation and eliminate manual deployment bottlenecks, reducing the manual effort by 100%.
        </li>
        <li>
          Enhanced the build pipeline by replacing hardcoded image SHAs with a dynamic image SHA resolution system that retrieves image digests from Google Cloud Artifact Registry and stores them in Cloud Spanner.
        </li>
        <li>
          Strengthened software supply chain traceability by integrating Google Cloud Build to automate Software Bill of Materials (SBOM) generation for 100% build environments.
        </li>
        <li>
          <span className="font-medium text-gray-200">Tech:</span> Go, Python, Protocol Buffers (Proto), TextProto, YAML, Dockerfile, Docker, Google Cloud Build, Pantheon Artifact Registry, Cloud Spanner, Unit Testing
        </li>
      </ul>
    )
  },
  {
    title: "Completed Student Upskilling Launchpad Program by Google",
    company: "Google",
    year: "May 2025",
    description: "Completed the Google India Student Upskilling Launchpad Program, enhancing technical skills, DSA knowledge, and interview preparation through hands-on learning and mentorship by Googlers."
  },
  {
    title: "Completed Graphs Programming Camp organized by AlgoUniversity",
    company: "AlgoUniversity",
    year: "December 2024",
    description: "Completed a Graphs Programming Camp led by the CEO of AlgoUniversity, focusing on advanced graph algorithms, problem-solving strategies, and shortcuts."
  }
];

const Experience = () => {
  return (
    <section id="experience" className="w-full py-16 flex flex-col items-center justify-center scroll-mt-24">
      <h2 className="heading mb-12">Experience</h2>
      <div className="flex flex-col gap-6 w-full max-w-5xl">
        {experienceData.map((exp, idx) => (
          <div
            key={idx}
            className="bg-gradient-to-b from-white/[0.06] to-white/[0.02] border border-white/10 hover:border-purple-400/40 rounded-2xl p-6 md:p-8 transition-colors duration-300"
          >
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-3">
              <div>
                <h3 className="text-xl font-semibold text-white">{exp.title}</h3>
                <div className="text-purple-300 font-medium text-sm">{exp.company}</div>
              </div>
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-purple-500/10 text-purple-300 border border-purple-500/20 w-fit">
                {exp.year}
              </span>
            </div>
            <div className="text-gray-300 text-sm leading-relaxed">{exp.description}</div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
