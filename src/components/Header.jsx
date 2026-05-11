import React from 'react';
import '../styles/Header.css';

function Header() {
  return (
    <section id="home" className="hero">
      <div className="hero-container">
        <div className="hero-content fade-in">
          <h1 className="hero-title">Hi, I'm Ayoub Benamouss</h1>
          <p className="hero-subtitle">
            Development Student | Cybersecurity Enthusiast | Always Learning
          </p>
          <div className="hero-buttons">
            <a href="#projects" className="btn btn-primary">View My Work</a>
            <a href="#contact" className="btn btn-secondary">Get In Touch</a>
          </div>
        </div>
        <div className="hero-scroll">
          <span>Scroll Down</span>
          <div className="scroll-arrow">↓</div>
        </div>
      </div>
    </section>
  );
}

export default Header;