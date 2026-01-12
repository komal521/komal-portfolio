import React from 'react'
import {motion} from 'framer-motion'
import KOMAL from'../assets/KOMAL.jpg'


const About= () => {
    
  return (
 <motion.div
    initial={{opacity:0,y:50}}
    whileInView={{opacity:1,y:0}}
    transition={{duration:0.6, ease: 'easeOut'}}
    viewport={{once:true}}
    id='About'
    className='py-8 bg-gray-900'
    >
        <div className='container mx-0 px-6'>
            {/*heading */}
            <h1 className='text-3xl font-bold text-center mb-4'>About
            <span className='text-purple-500'>Me </span></h1>
            <p className='text-gray-400 text-center max-w-2xl mx-auto mb-16' >
                Hi! I’m Komal. I really enjoy creating frontend websites and 
                building interactive web experiences. In my free time, I like
                 playing games and drawing, which keeps me creative and energized.
                  I love combining my passion for coding with creativity to make
                   websites fun and engaging.</p>
                   {/*image + my journey */}
                   <div className='flex flex-col md:flex-row items-stretch gap-10'>
                    {/*image*/}
                    <div className='md:w-1/2 h-full flex rounded-2xl overflow-hidden'>
                    <motion.img
                  initial={{opacity:0,y:50}}
                   whileInView={{opacity:1,y:0}}
                 transition={{duration:0.9, ease: 'easeOut'}}
                 viewport={{once:false,amount:0.2}}
                    className='w-full h-[350px] md:h-[400px] object-cover'
                    src={KOMAL}alt="pic"/>
                    </div>
                    {/*Text-content*/ } 
                    <motion.div 
                    initial={{opacity:0,y:50}}
                   whileInView={{opacity:1,y:0}}
                 transition={{duration:0.9, ease: 'easeOut'}}
                 viewport={{once:false,amount:0.2}}
                 className='md:w-1/2'
                 >
                    <div className='rounded-2xl p-4 h-full flex flex-col justify-center'>
                        <h3 className='text-2xl font-semibold mb-6'>MY JOURNEY</h3>
                        <p className='text-gray-300 mb-6'> I am Komal😇🦋✨,
                            i was born on 22 march 2005, i have completed my Btech in computer
                            science Engineering from sardar Beant State University. I have a strong interest in 
            frontend web development and enjoy creating visually appealing and user
            -friendly websites.</p>
            <p className='text-gray-300 mb-0'> In my free time, I engage in activities such as gaming and drawing,
     which enhance my creativity and problem-solving skills. I have successfully
      developed multiple projects, including a calculator, an Amazon clone, a to-do
       platform, and a personal portfolio.</p>
       </div>
       </motion.div>
       </div>
     </div>
      </motion.div>                
  );
};

export default About