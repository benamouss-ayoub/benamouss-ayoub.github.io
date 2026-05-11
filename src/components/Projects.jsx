import React from 'react';
import '../styles/Projects.css';

function Projects() {
  const projects = [
    {
      id: 1,
      title: 'Portfolio Website',
      description: 'Modern portfolio built with React, showcasing my work with smooth animations and responsive design.',
      tech: ['React', 'JavaScript', 'CSS', 'Responsive'],
      icon: '🌐',
      link: '#'
    },
    {
      id: 2,
      title: '2D Game - C++',
      description: 'Interactive 2D game developed with C++ using game development concepts and graphics rendering.',
      tech: ['C++', 'Game Dev', 'Graphics'],
      icon: '🎮',
      link: '#'
    },
    {
      id: 3,
      title: 'Tourist Website',
      description: 'Responsive front-end website showcasing tourism destinations with interactive features and modern UI.',
      tech: ['HTML', 'CSS', 'JavaScript', 'Responsive'],
      icon: '✈️',
      link: 'https://yousseffouttouh.github.io/mini_projet/'
    }
  ];

  return (
    <section id="projects" className="projects">
      <div className="projects-container">
        <h2 className="section-title">My Projects</h2>
        <div className="projects-grid">
          {projects.map((project) => (
            <div key={project.id} className="project-card">
              <div className="project-icon">{project.icon}</div>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="project-tech">
                {project.tech.map((tech, i) => (
                  <span key={i} className="tech-badge">{tech}</span>
                ))}
              </div>
              <a href={project.link} target="_blank" className="project-link">View Project →</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;