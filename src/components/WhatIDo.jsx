import React from 'react';
import '../styles/WhatIDo.css';

function WhatIDo() {
  const services = [
    {
      icon: '🔒',
      title: 'Bug Bounty Hunting',
      description: 'Identifying and reporting security vulnerabilities in web applications and systems.'
    },
    {
      icon: '⚙️',
      title: 'Back-End Development',
      description: 'Building robust server-side applications with Python, PHP, Node.js, and databases.'
    },
    {
      icon: '🌐',
      title: 'Full-Stack Projects',
      description: 'Creating complete web solutions with modern front-end and back-end technologies.'
    },
    {
      icon: '🎮',
      title: 'Game Development',
      description: 'Building interactive 2D games using C++ and game development concepts.'
    }
  ];

  return (
    <section id="what-i-do" className="what-i-do">
      <div className="what-i-do-container">
        <h2 className="section-title">What I Do</h2>
        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-card">
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhatIDo;