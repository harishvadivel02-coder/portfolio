import React from 'react'
import './About.css'
import img1 from '../../assets/web1.png'

function About() {
  return (
    <div className="ahead" id='About'>
        <h1> What i do</h1> 
        <p> expertise in building scalable, responsive, and full-stack web applications using MongoDB, Express.js, React.js, and Node.js. Skilled in JavaScript (ES6+), HTML5, CSS3, and modern frameworks to develop user-friendly and dynamic interfaces. Experienced in RESTful API design, authentication (JWT, OAuth), database management, and server-side logic. Strong focus on state management, performance optimization, and cross-browser compatibility. Passionate about delivering secure, efficient, and maintainable solutions while staying up to date with modern web technologies.</p>
        <div className="boxmodel">
            <div className="box1"><img src={img1} alt="" /><h2>UI/UX design</h2></div>
            <div className="box2"><img src={img1}alt="" /><h2>Web Design</h2></div>
            <div className="box3"><img src={img1}alt="" /><h2>Backend development</h2></div>
        </div>
    </div>
  )
}

export default About