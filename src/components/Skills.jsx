import React from "react"
import{ motion} from "framer-motion";

const Skills=()=>{
   
    return(
        <motion.div
         initial={{opacity:0,y:30}}
    whileInView={{opacity:1,y:0}}
    transition={{duration:1, ease: 'easeOut'}}
    viewport={{once:false, amount:0.2}}
    id="Skills"
    className='pt-7 pb-12 bg-dark-100'>
        <div className='container mx-auto px-6'>
            <h2 className='text-3xl font-bold text-center mb-2 '>
                MY<span className="text-purple-950">Skills</span>
            </h2>
            <p className='text-gray-400 text-center max-w-2xl mx-auto mb-10'>I am a Frontend Developer with strong expertise in building
                 responsive and user-friendly web interfaces. I work with modern
                  technologies such as HTML, CSS, JavaScript, React.js, and Tailwind
                   CSS to develop clean, scalable, and maintainable applications.
                    I focus on performance optimization, accessibility, 
                    and delivering a seamless user experience across all device</p>
                    {/*Skills card */}
                    <div className='grid grid-cols-1 sm:grid-cols-2
                    md:grid-cols-3 gap-6  justify-center'>
                        {/*html */}
                        <motion.div
                        initial={{opacity:0,y:30}}
                        whileInView={{opacity:1,y:0}}
                        transition={{duration:0.6,delay:0}}
                        whileHover={{scale:1.08}}
                        className="bg-gradient-to-r from-orange-400  to-red-500 p-[2px]
                        rounded-2xl">
                            <div className="bg-[#0f172a] p-6 rounded-2xl text-center">
                            <h3 className="text-lg font-bold mb-2 text-purple-600 transition duration-300 hover:text-red-600 group">HTML</h3>
                            <motion.p
                            initial={{opacity:0}}
                            whileInView={{opacity:1}}
                            transition={{delay:0}}
                            className="text-sm text-gray-300">
                              Turning design concepts into structured, semantic, and responsive web layouts using HTML.
                            </motion.p></div>
                        </motion.div>

                        {/*css */}
                          <motion.div
                        initial={{opacity:0,y:30}}
                        whileInView={{opacity:1,y:0}}
                        transition={{duration:0.6,delay:0}}
                        whileHover={{scale:1.08}}
                        className="bg-gradient-to-r from-orange-400 to-red-500 p-[2px]
                        rounded-2xl">
                            <div className="bg-[#0f172a] p-6 rounded-2xl  text-center">
                            <h3 className="text-lg font-bold mb-2 text-purple-600  transition duration-300 hover:text-red-600 group">CSS</h3>
                            <motion.p
                            initial={{opacity:0}}
                            whileInView={{opacity:1}}
                            transition={{delay:0}}
                            className="text-sm text-gray-300">
                               Skilled in creating polished layouts, animations, and interactive designs for seamless user experiences.
                            </motion.p></div>
                        </motion.div>
                        {/*java script */}
                           <motion.div
                        initial={{opacity:0,y:30}}
                        whileInView={{opacity:1,y:0}}
                        transition={{duration:0.6,delay:0}}
                        whileHover={{scale:1.08}}
                        className="bg-gradient-to-r from-orange-400 to-red-500 p-[2px]
                        rounded-2xl">
                            <div className="bg-[#0f172a] p-6 rounded-2xl  text-center">
                            <h3 className="text-lg font-bold mb-2 text-purple-600  transition duration-300 hover:text-red-600 group">JAVA SCRIPT</h3>
                            <motion.p
                            initial={{opacity:0}}
                            whileInView={{opacity:1}}
                            transition={{delay:0}}
                            className="text-sm text-gray-300">
                              Turning static web pages into dynamic and interactive experiences using JavaScript.
                            </motion.p></div>
                        </motion.div>
                        {/*REACT.JS */}
                          <motion.div
                        initial={{opacity:0,y:30}}
                        whileInView={{opacity:1,y:0}}
                        transition={{duration:0.6,delay:0}}
                        whileHover={{scale:1.08}}
                        className="bg-gradient-to-r from-orange-400 to-red-500 p-[2px]
                        rounded-2xl">
                            <div className="bg-[#0f172a] p-6 rounded-2xl text-center">
                            <h3 className="text-lg font-bold mb-2 text-purple-600  transition duration-300 hover:text-red-600 group">REACT.JS</h3>
                            <motion.p
                            initial={{opacity:0}}
                            whileInView={{opacity:1}}
                            transition={{delay:0}}
                            className="text-sm text-gray-300">
                       Building polished, high-performance web applications with React.js and modern front-end technologies
                            </motion.p></div>
                        </motion.div>
                        {/*TAILWIND CSS */}
                        <motion.div
                        initial={{opacity:0,y:30}}
                        whileInView={{opacity:1,y:0}}
                        transition={{duration:0.6,delay:0}}
                        whileHover={{scale:1.08}}
                        className="bg-gradient-to-r from-orange-800 to-red-700 p-1 ">
                            <div className="bg-[#0f172a] p-6 rounded-2xl text-center h-full flex flex-col justify-center ">
                            <h3 className="text-lg font-bold mb-2 text-purple-600  transition duration-300 hover:text-red-600 group">TAILWIND CSS</h3>
                            <motion.p
                            initial={{opacity:0}}
                            whileInView={{opacity:1}}
                            transition={{delay:0}}
                            className="text-sm text-gray-300">
                           Expert in crafting clean, adaptive, and dynamic designs quickly with Tailwind CSS
                            </motion.p></div>
                        </motion.div>
                        </div></div></motion.div>
                
    );
};
export default Skills