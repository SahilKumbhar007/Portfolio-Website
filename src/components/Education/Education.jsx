import React from 'react'
import { education } from '../../constants'

const Education = () => {
  return (
      <section
           id="education"
           className="py-24 px-[12vw] md:px-[7vw] lg:px-[16vw] font-sans bg-skills-gradient"
         >
           {/* Heading */}
           <div className="text-center mb-16">
             <h2 className="text-4xl font-bold text-white">EDUCATION</h2>
     
             <div className="w-32 h-1 bg-purple-500 mx-auto mt-4"></div>
     
             <p className="text-gray-400 mt-4 text-lg font-semibold">
              My education has been   journey of learning and devlopment. here are the details of my academic background 
             </p>
           </div>
     
           {/* Timeline */}
           <div className="relative">
             {/* Vertical Line */}
             <div className="absolute left-4 sm:left-1/2 transform sm:-translate-x-1/2 w-1 bg-white h-full"></div>
     
             {education.map((education, index) => (
               <div
                 key={education .id}
                 className={`relative flex flex-col sm:flex-row items-center mb-16 ${
                   index % 2 === 0
                     ? "sm:justify-end"
                     : "sm:justify-start"
                 }`}
               >
                 {/* Timeline Dot */}
                 <div className="absolute left-4 sm:left-1/2 transform -translate-x-1/2 bg-gray-800 border-4 border-[#8245ec] w-12 h-12 sm:w-16 sm:h-16 rounded-full flex justify-center items-center z-10 overflow-hidden">
                   <img
                     src={education.img}
                     alt={education.school}
                     className="w-full h-full object-cover rounded-full"
                   />
                 </div>
     
                 {/* Experience Card */}
                 <div className="w-full sm:w-[45%] ml-12 sm:ml-0 bg-gray-900 p-6 rounded-xl shadow-lg border border-gray-700">
                   <h3 className="text-xl font-bold text-white">
                     {education.degree}
                   </h3>
     
                   <h4 className="text-purple-400 font-semibold">
                     {education.school}
                   </h4>
     
                   <p className="text-gray-400 text-sm mt-1">
                     {education.date}
                   </p>
     
                   <p className="text-gray-300 mt-3 font-bold"> Grade :
                     {education.grade}
                   </p>
                
                 <p  className='mt-4 text-gray-400 font-bold'>{education.desc} </p>
                 </div>
               </div>
             ))}
           </div>
         </section>
  )
}

export default Education
