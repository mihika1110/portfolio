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
      <h2 className="heading mb-10">Experience</h2>
      <div className="flex flex-col gap-6 w-full max-w-2xl">
        {experienceData.map((exp, idx) => (
          <div key={idx} className="bg-transparent border border-gray-700 rounded-xl p-6 shadow-lg backdrop-blur-md">
            <h3 className="text-xl font-semibold text-white mb-1">{exp.title}</h3>
            <div className="text-gray-400 mb-1">{exp.company} &bull; {exp.year}</div>
            <div className="text-gray-300 text-sm">{exp.description}</div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
