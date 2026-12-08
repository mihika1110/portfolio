import React from "react";
import { TextGenerateEffect } from "./ui/TextGenerateEffect";
import MagicButton from "./MagicButton";
import { FaDownload } from "react-icons/fa6";

const DownloadResume = () => (
  <section id="download-resume" className="w-full py-16 flex flex-col items-center justify-center scroll-mt-24">
    <TextGenerateEffect words="Download Resume" className="text-4xl md:text-5xl text-center mb-10" />
    <div className="flex flex-col md:flex-row gap-8 w-full max-w-2xl justify-center items-center">
      <div className="flex flex-col items-center gap-3 w-full md:w-auto">
        <h3 className="text-xl font-semibold text-white">SWE Resume</h3>
        <a href="https://drive.google.com/file/d/1eqDadycficrwh7TGtvC1bd3q2stD19US/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="w-full flex justify-center">
          <MagicButton
            title="Download SWE PDF"
            icon={<FaDownload />}
            position="right"
            otherClasses="w-full md:w-64"
          />
        </a>
      </div>
      <div className="flex flex-col items-center gap-3 w-full md:w-auto">
        <h3 className="text-xl font-semibold text-white">AI/ML Resume</h3>
        <a href="https://drive.google.com/file/d/1VZuljdpJwHUXEiWhVecOnNKKLGY_y6k4/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="w-full flex justify-center">
          <MagicButton
            title="Download AI/ML PDF"
            icon={<FaDownload />}
            position="right"
            otherClasses="w-full md:w-64"
          />
        </a>
      </div>
    </div>
  </section>
);

export default DownloadResume; 