import React from 'react';
import '../styles/Summary.css';

function Summary() {
  return (
    <section id="about" className="about">
      <div className="about-container">
        <h2 className="section-title">About Me</h2>
        <div className="about-content">
          <div className="about-text">
            <p>
              I'm a passionate computer science student at Faculty of Science Semlalia, 
              currently in my 2nd year of Bachelor's Degree in Fundamental Informatics.
            </p>
            <p>
              I specialize in back-end development and have a strong interest in cybersecurity. 
              I love building scalable applications, hunting for security vulnerabilities, 
              and constantly learning new technologies.
            </p>
            <p>
              When I'm not coding, you'll find me exploring bug bounty programs, 
              developing games, or contributing to open-source projects.
            </p>
          </div>
          <div className="about-info">
            <div className="info-item">
              <h3>📚 Education</h3>
              <p>Bachelor's in Computer Science</p>
              <p>Faculty of Science Semlalia</p>
            </div>
            <div className="info-item">
              <h3>🎯 Focus</h3>
              <p>Back-End Development</p>
              <p>Cybersecurity & Bug Bounty</p>
            </div>
            <div className="info-item">
              <h3>🌍 Location</h3>
              <p>Marrakech, Morocco</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Summary;