import React from 'react'
import './Intro.css'
import bg from '../../assets/myimg1.png'
import {Link}  from 'react-scroll';

function Intro() {
  return (
    <section id="intro">
        <div className="leftside">
            <span className="hello">Hello</span>
            <span className="introtext">I'm <span className="introname">Harish</span><br />MERN Stack Developer</span>
            <p className="intropara"> Developer with expertise in building scalable, responsive, and full-stack web applications using MongoDB, Express.js, React.js, and Node.js</p>
            <Link><button className='button'>Hire me</button></Link>
        </div>
        <img className="bg"   src={bg} alt="" />    
    </section>
  )
}

export default Intro