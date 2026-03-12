import React from 'react'
import Navbar from './component/Navbar/Navbar'
import Intro from './component/Intro/Intro';
import './app.css';
import About from './component/About/About';
import Skills from './component/Skills/Skills';
import Projects from './component/Projects/Projects';
import Contact from './component/Contact/Contact';
import Footer from './component/Footer/Footer';

function App() {
  return (
    <div>
      <Navbar/>
      <Intro/>
      <About id='about'/>
      <Skills id='Skills' />
      <Projects id='Projects'/>
      <Contact id='contact'/>
      <Footer/>
    </div>
  )
}

export default App