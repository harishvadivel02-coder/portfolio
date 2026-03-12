import React from 'react';
import './Projects.css';

const projects = [
  {
    title: 'Food Store',
    desc: 'A full-stack food ordering platform with cart, auth, and payment integration.',
    tech: ['React', 'Node.js', 'MongoDB'],
    link: 'https://your-foodstore-link.com',
    bg: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=80',
  },
  {
    title: 'E-Commerce Shop',
    desc: 'Online shopping app with product listings, filters, and checkout flow.',
    tech: ['React', 'Express', 'MongoDB'],
    link: 'https://your-ecommerce-link.com',
    bg: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=600&q=80',
  },
  {
    title: 'Portfolio Website',
    desc: 'Personal developer portfolio with smooth animations and responsive design.',
    tech: ['React', 'CSS3'],
    link: 'https://your-portfolio-link.com',
    bg: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=80',
  },
  {
    title: 'Rent a Ride',
    desc: 'Vehicle rental platform to browse, book, and manage bike or car rentals with ease.',
    tech: ['React', 'Node.js', 'MongoDB'],
    link: 'https://your-rentaride-link.com',
    bg: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80',
  },
  {
    title: 'College Management',
    desc: 'Frontend system to manage students, departments, timetables, and faculty listings.',
    tech: ['React', 'CSS3'],
    link: 'https://your-collegemanagement-link.com',
    bg: 'https://images.unsplash.com/photo-1607237138185-eedd9c632b0b?w=600&q=80',
  },
];

const Projects = () => {
  return (
    <section className="projects-section" id='project'>
      <div className="projects-header">
        <span className="projects-label">What I've built</span>
        <h2 className="projects-title">My <em>Projects</em></h2>
      </div>

      <div className="projects-grid" >
        {projects.map((project, i) => (
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="project-card"
            key={project.title}
            style={{ animationDelay: `${i * 0.1}s` }}
          >
            {/* Background image */}
            <div className="project-img">
              <img src={project.bg} alt={project.title} />
              <div className="project-overlay" />
            </div>

            {/* Arrow icon top right */}
            <div className="project-arrow">↗</div>

            {/* Content at bottom */}
            <div className="project-content">
              <div className="project-tech">
                {project.tech.map(t => (
                  <span key={t} className="tech-tag">{t}</span>
                ))}
              </div>
              <h3 className="project-name">{project.title}</h3>
              <p className="project-desc">{project.desc}</p>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
};

export default Projects;