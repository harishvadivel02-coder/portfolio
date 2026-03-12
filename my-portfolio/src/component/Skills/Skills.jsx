import React from 'react';
import './Skills.css'

// 👇 Replace these with your actual image imports
import htmlImg from '../../assets/html.png';
import cssImg from '../../assets/css.png';
import jsImg from '../../assets/js.png';
import reactImg from '../../assets/react.png';
import nodeImg from '../../assets/node.png';
import expressImg from '../../assets/express.png';
import mongoImg from '../../assets/mongo.png';
import gitImg from '../../assets/git.png';
import restImg from '../../assets/rest.png';
import jwtImg from '../../assets/jwt.png';

const skills = [
  { name: 'HTML5',       img: htmlImg,    level: 'Expert'        },
  { name: 'CSS3',        img: cssImg,     level: 'Expert'        },
  { name: 'JavaScript',  img: jsImg,      level: 'Advanced'      },
  { name: 'React.js',    img: reactImg,   level: 'Advanced'      },
  { name: 'Node.js',     img: nodeImg,    level: 'Advanced'      },
  { name: 'Express.js',  img: expressImg, level: 'Advanced'      },
  { name: 'MongoDB',     img: mongoImg,   level: 'Intermediate'  },
  { name: 'Git & GitHub',img: gitImg,     level: 'Advanced'      },
  { name: 'REST API',    img: restImg,    level: 'Advanced'      },
  { name: 'JWT / OAuth', img: jwtImg,     level: 'Intermediate'  },
];

const levelColor = {
  Expert:       '#c8f03c',
  Advanced:     '#3ccff0',
  Intermediate: '#f0923c',
};

const Skills = () => {
  return (
    <section className="skills-section" id='skills'>
      <div className="skills-header">
        <span className="skills-label">What I work with</span>
        <h2 className="skills-title">My <em>Skillset</em></h2>
      </div>

      <div className="skills-grid">
        {skills.map((skill, i) => (
          <div
            className="skill-card"
            key={skill.name}
            style={{ animationDelay: `${i * 0.07}s` }}
          >
            <div className="skill-img-wrap">
              <img src={skill.img} alt={skill.name} />
            </div>
            <h3 className="skill-name">{skill.name}</h3>
            <span
              className="skill-level"
              style={{ color: levelColor[skill.level] }}
            >
              {skill.level}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;