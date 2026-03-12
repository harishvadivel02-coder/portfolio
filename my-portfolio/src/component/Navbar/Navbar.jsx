import React, { useState, useEffect } from 'react';
import './navbar.css';
import logo from '../../assets/navimg.png';
import { Link } from 'react-scroll';

function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className={`Navbar ${scrolled ? 'scrolled' : ''}`}>
      <img src={logo} alt="logo" className='logo' />

      <div className="navbarmenu">
       
        <Link
          className='desktopmenulist'
          to="About"
          spy={true}
          smooth={true}
          duration={600}
          offset={-70}
          activeClass="active"
        >
          About
        </Link>
        <Link
          className='desktopmenulist'
          to="skills"
          spy={true}
          smooth={true}
          duration={600}
          offset={-70}
          activeClass="active"
        >
          Skills
        </Link>
        <Link
          className='desktopmenulist'
          to="project"
          spy={true}
          smooth={true}
          duration={600}
          offset={-70}
          activeClass="active"
        >
          Project
        </Link>
      </div>

      <Link
        to="contact"
        spy={true}
        smooth={true}
        duration={600}
        offset={-70}
      >
        <button className='desktopmenu'>Contact</button>
      </Link>
    </div>
  );
}

export default Navbar;