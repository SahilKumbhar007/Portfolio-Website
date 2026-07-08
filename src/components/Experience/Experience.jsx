import React from "react";
import { experiences } from "../../constants";


const Experience = () => {
  return (
    <section
      id="experience"
      className="py-24 px-[12vw] md:px-[7vw] lg:px-[16vw] font-sans bg-skills-gradient"
    >
      {/* Heading */}
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-white">EXPERIENCE</h2>

        <div className="w-32 h-1 bg-purple-500 mx-auto mt-4"></div>

        <p className="text-gray-400 mt-4 text-lg font-semibold">
          A collection of my work experience and the roles I have taken in
          various organizations.
        </p>
      </div>

      {/* Timeline */}
      <div className="relative">
        {/* Vertical Line */}
        <div className="absolute left-4 sm:left-1/2 transform sm:-translate-x-1/2 w-1 bg-white h-full"></div>

        {experiences.map((experience, index) => (
          <div
            key={experience.id}
            className={`relative flex flex-col sm:flex-row items-center mb-16 ${
              index % 2 === 0
                ? "sm:justify-start"
                : "sm:justify-end"
            }`}
          >
            {/* Timeline Dot */}
            <div className="absolute left-4 sm:left-1/2 transform -translate-x-1/2 bg-gray-800 border-4 border-[#8245ec] w-12 h-12 sm:w-16 sm:h-16 rounded-full flex justify-center items-center z-10 overflow-hidden">
              <img
                src={experience.img}
                alt={experience.company}
                className="w-full h-full object-cover rounded-full"
              />
            </div>

            {/* Experience Card */}
            <div className="w-full sm:w-[45%] ml-12 sm:ml-0 bg-gray-900 p-6 rounded-xl shadow-lg border border-gray-700">
              <h3 className="text-xl font-bold text-white">
                {experience.role}
              </h3>

              <h4 className="text-purple-400 font-semibold">
                {experience.company}
              </h4>

              <p className="text-gray-400 text-sm mt-1">
                {experience.date}
              </p>

              <p className="text-gray-300 mt-3">
                {experience.desc}
              </p>
              <div className="mt-4"> 
                <h5 className="font-medium text-white">Skills: </h5>
                <ul  className="flex flex-wrap mt-2">  
                  {experience.skills.map((skill,index) =>(
                    <li
                    key={index}
                    className="bg-[#8245ec]  text-gray-300 px-4 py-1 text-xs sm:text-sm rounded-lg mr-2 border border-gray-400"
                    >{skill}  


                    </li>
                  ))}
                </ul>
                 </div> 
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;