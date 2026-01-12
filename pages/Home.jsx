import React from 'react'
import Hero from '../components/hero'
import About from '../components/about'
import Skills from '../components/skills'
import Projects from '../components/Projects'
import ExperienceSection from '../components/Experience'
import Contact from '../components/Contact'


 
const Home = () => {
  return (
    <div>
      <Hero/>
      <About/>
      <Skills/>
      <Projects/>
      <ExperienceSection/>
      <Contact/>
      
  
    </div>
  )
}

export default Home