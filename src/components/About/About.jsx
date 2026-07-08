import React from "react";
import { TypeAnimation } from "react-type-animation";
import profileImage from "../../assets/profile3.png";
import Tilt from "react-parallax-tilt";

const About = () => {
  return (
    <section
      id="about"
      className="min-h-screen px-5 sm:px-8 md:px-[7vw] lg:px-[12vw] flex items-center py-12"
    >
      <div className="flex flex-col-reverse md:flex-row items-center justify-between w-full gap-10 md:gap-12">

        {/* Left Side Content */}
        <div className="w-full md:w-1/2 text-center md:text-left">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white leading-tight">
            Hi, I am
          </h1>

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mt-3 md:mt-4">
            Sahil Kumbhar
          </h2>

          <h3 className="text-xl sm:text-2xl md:text-4xl font-semibold mt-6 md:mt-8 flex flex-wrap justify-center md:justify-start gap-2">
            <span className="text-white">I am a</span>

            <span className="text-[#8245ec]">
              <TypeAnimation
                sequence={[
                  "Fullstack Developer",
                  2000,
                  "App Developer",
                  2000,
                  "UI/UX Designer",
                  2000,
                  "Coder",
                  2000,
                ]}
                speed={50}
                repeat={Infinity}
              />
            </span>
          </h3>

          <p className="text-gray-400 text-base sm:text-lg md:text-xl mt-6 md:mt-10 leading-relaxed max-w-2xl mx-auto md:mx-0">
            I am a full-stack developer with over 6 Months of experience in
            building scalable web applications. Skilled in both front-end and
            back-end development, I specialize in the MERN stack and other
            modern technologies to create seamless user experiences and
            efficient solutions.
          </p>
        </div>

        {/* Right Side Image */}
        <div className="w-full md:w-1/2 flex justify-center">
          <Tilt
            tiltMaxAngleX={15}
            tiltMaxAngleY={15}
            perspective={1000}
            transitionSpeed={1000}
            scale={1.05}
            gyroscope={true}
          >
            <img
              src={profileImage}
              alt="Profile"
              className="w-56 h-56 sm:w-72 sm:h-72 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full object-cover border-4 border-[#8245ec] shadow-lg shadow-[#8245ec]/40"
            />
          </Tilt>
        </div>

      </div>
    </section>
  );
};

export default About;