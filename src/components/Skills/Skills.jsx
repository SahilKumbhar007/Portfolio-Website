import React, { useState } from "react";
import { SkillsInfo } from "../../constants";
import Tilt from "react-parallax-tilt";

const Skills = () => {
  const [selectedSkill, setSelectedSkill] = useState("");

  return (
    <section
      id="skills"
      className="py-24 px-[12vw] md:px-[7vw] lg:px-[20vw] font-sans bg-skills-gradient .clip-path-custom "
    >
      <div className="text-center mb-8">
        <h2 className="text-3xl sm:text-4xl font-bold text-white">
          SKILLS
        </h2>

        <div className="w-24 h-1 bg-[#8245ec] mx-auto mt-2"></div>

        <p className="text-gray-400 mt-4 text-lg font-semibold">
          A collection of technical skills and expertise honed through
          various projects and experience.
        </p>
      </div>

      <div className="flex flex-wrap gap-5 py-10 justify-between">
        {SkillsInfo.map((category) => (
          <div
            key={category.title}
            className="bg-gray-900 px-6 sm:px-10 py-8 mb-10 w-full sm:w-[48%] rounded-2xl border border-white shadow-[0_0_20px_1px_rgba(130,69,236,0.3)]"
          >
            <h3 className="text-2xl sm:text-3xl font-semibold text-gray-400 mb-6 text-center">
              {category.title}
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {category.skills.map((skill) => (
                <Tilt
                  key={skill.name}
                  tiltMaxAngleX={10}
                  tiltMaxAngleY={10}
                  scale={1.05}
                  transitionSpeed={1000}
                >
                  <div
                    onClick={() => setSelectedSkill(skill.name)}
                    className={`flex items-center gap-3 border rounded-xl px-4 py-3 min-h-[60px] cursor-pointer transition-all duration-300
                    ${
                      selectedSkill === skill.name
                        ? "bg-[#8245ec] border-[#8245ec]"
                        : "bg-transparent border-gray-700 hover:border-[#8245ec]"
                    }`}
                  >
                    <img
                      src={skill.logo}
                      alt={skill.name}
                      className="w-6 h-6 sm:w-8 sm:h-8"
                    />

                    <span className="text-white">
                      {skill.name}
                    </span>
                  </div>
                </Tilt>
              ))}
            </div>
          </div>
        ))}
      </div>

      {selectedSkill && (
        <div className="text-center mt-8">
          <p className="text-white text-xl">
            Selected Skill:{" "}
            <span className="text-[#8245ec] font-bold">
              {selectedSkill}
            </span>
          </p>
        </div>
      )}
    </section>
  );
};

export default Skills;