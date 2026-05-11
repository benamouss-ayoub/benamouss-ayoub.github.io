import React from 'react';
import '../styles/Skills.css';

function Skills() {
  const skillCategories = [
    {
      category: 'Back-End',
      skills: ['Python', 'PHP', 'Node.js', 'Express.js', 'Laravel']
    },
    {
      category: 'Front-End',
      skills: ['React', 'JavaScript', 'HTML', 'CSS', 'Responsive Design']
    },
    {
      category: 'Databases',
      skills: ['MySQL', 'MongoDB', 'SQL']
    },
    {
      category: 'Tools & Other',
      skills: ['Git/GitHub', 'Docker', 'Linux', 'RESTful APIs', 'C++']
    }
  ];

  return (
    <section id="skills" className="skills">
      <div className="skills-container">
        <h2 className="section-title">Skills & Technologies</h2>
        <div className="skills-grid">
          {skillCategories.map((category, idx) => (
            <div key={idx} className="skill-category">
              <h3>{category.category}</h3>
              <div className="skill-tags">
                {category.skills.map((skill, i) => (
                  <span key={i} className="skill-tag">{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;