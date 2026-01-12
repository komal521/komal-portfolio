import React from "react";
import {motion} from "framer-motion";
const ExperienceSection = () =>{


const Experience = [
    {
        role:"Frontend Developer Intern",
        company:"NathoAsto Global",
        duration:"Dec 2025-present",
        details:[
           "started working as a frontend developer focusing on building responsive web apps.",
           "gained practical experience with React.js, Tailwind CSS ,and Java script.",
           "collaborated on small projects and learned professional workflow." 
        ]
    },
    {
        role:"personal projects",
        company:"NathoAsto Global",
        duration:"2025",
        details:[
            "Built calculator,portfolio website, and to-do platform using html,css,java script,  React.js,and tailwindcss.",
        "implemented responsive and interactive UI for seamless user experience.",
        "focused on clean code,resable components,and functionality." 
        ]
    },
    {
        role:"Graphic design skill",
        company:"NathoAsto Global",
        duration:"2025",
        details:[
            "Applied basic graphical elements in projects like buttons, icons, and layouts.",
        "Enhanced project UI with simple visual styling without advanced animations."
        ]
    }
];
return(
    <motion.div
      initial={{opacity:0, y:50}}
   whileInView={{opacity:1, y:0}}
   transition={{duration:1, ease: 'easeOut'}}
   viewport={{once:false,amount:0.2}}
   id="Experience"
   className="pt-8 pb-10 bg-dark-100">
    <div className="container mx-auto px-6">
        {/*section heading */}
        <h2 className="text-3xl font-bold text-center mb-4">my
            <span className="text-purple-950">Experience</span>
        </h2>
        <p className="text-gray-400 text-center max-w-2xl mx-auto mb-16">
           summary of my internship,projects,and skills where i applied frontend development.
        </p>
        {/*experience cards */}
        <div className=" grid grid-cols-1 md:grid-cols-2 gap-6 justify-items-center">
            {Experience.map((exp,index)=>(
                <motion.div
                key={index}
                initial={{opacity:0,y:30}}
                whileInView={{ opacity:1,y:0}}
                transition={{duration:0.6,delay:index*0.2}}
                whileHover={{scale:1.05}}
                className="bg-gradient-to-r from-orange-400 to-red-700 p-[2px] rounded-2xl w-full"
                >
                    <div className="bg-dark-200 p-6 rounded-2xl text-center flex flex-col justify-between h-full">
                        <h3 className="text-xl font-bold mb-2 text-purple-800">{exp.role}</h3>
                        <p className="text-gray-400 ">{exp.company}|{exp.duration}</p>
                        <ul className="text-gray-300 mt-2 list-disc ml-5 text-left">
                            {exp.details.map((point,i)=>(
                                <li key={i}>{point}</li>

                            ))}
                        </ul>
                    </div>

                </motion.div>

            ))}
        </div>

    </div>

   </motion.div>
);
};
export default ExperienceSection;


