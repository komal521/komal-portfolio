import React from 'react'
import {motion} from 'framer-motion'
import Project1 from'../assets/Projects1.png'
import Project2 from'../assets/Project2.png'
import Project3 from'../assets/Project3.jpeg'

const Projects = () => {
  return (
    <motion.div
      initial={{opacity:0,y:50}}
    whileInView={{opacity:1,y:0}}
    transition={{duration:1, ease: 'easeOut'}}
    viewport={{once:false, amount:0.2}}
    id='Projects'
    className='pt-4 pb-8 bg-dark-200'
    >
        <div className='container mx-auto px-6'>
          {/*heading */}
            <h2 className='text-3xl font-bold text-center mb-4'>MY 
                <span className='text-purple'>PROJECTS</span>
            </h2>
            <p className='text-gray-700 text-center max-w-2xl mx-auto mb-10'>
              Developed a responsive and visually engaging frontend application 
              using modern web technologies. Focused on clean UI, smooth 
              interactions, and an intuitive user experience.</p>
              {/*Projects section */}
              <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-5'>
                {/*project card 1 */}
                <div className='bg-gray-700 rounded-2xl overflow-hidden shadow-lg 
                transition-transform transition-shadow duration-300 hover:-translate-y-2
                hover:shadow-2xl cursor-pointer'>
                <div className='flex justify-center mt-6'>
                  <img src={Project1} alt='project'
                  className='h-48 object-contain' /></div>
                  <div className='p-6'>
                    <h3 className='text-xl font-semibold mb-2 text-purple transition-colors 
                    duration-300 hover:text-purple text-xl font-bold mb-4'>Frontend Portfolio Website</h3>
                    <p className='text-white text-sm'>A React-based calculator application with a clean UI that performs basic arithmetic operations and displays calculation history.</p>
                  </div>
                </div>
                {/*project 2 */}
                <div className=' bg-gray-700 rounded-2xl overflow-hidden shadow-lg
                transition-transform transition-shadow duration-300 hover:-translate-y-2
                hover:shadow-2xl cursor-pointer'>
                  <div className='flex justify-center mt-6'>
                    <img src={Project2} alt='PROJECT'
                    className='h-48 object-contain'/>
                  </div>
                  <div className='p-6'>
                  <h3 className='text-purple text-xl font-bold mb-4'>KOMAL PORTFOLIO</h3>
                  <p className='text-white text-sm'>I built a responsive portfolio using React and Tailwind CSS, showcasing my projects and skills. I added smooth animations with Framer Motion for an engaging and interactive user experience.</p>
                </div>
                </div>
                {/* project 3 */}
                <div className='bg-gray-700 rounded-2xl overflow-hidden shadow-lg
                transition-transform transition-shadow duration-300 hover:-translate-y-2
                hover: shadow-2xl cursor-pointer'>
                  <div className='flex justify-center mt-6'>
                    <img src={Project3} alt='project'
                    className='h-48 object-contain'/>
                  </div>
                  <div className='p-6'>
                    <h3 className='text-purple text-xl font-bold mb-4'>TO-DO PLATFORM</h3>
                    <p className='text-white text-sm'>A responsive task management application built
                       with React that helps users organize, track, and prioritize daily tasks efficiently.
                        Features include adding, editing, and deleting tasks with a clean and intuitive 
                        interface.</p>
                  </div>

                </div>

              </div>
              </div>



    </motion.div>
  )
}

export default Projects