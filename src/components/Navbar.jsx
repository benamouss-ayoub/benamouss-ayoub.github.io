import React, { useState } from 'react';
import '../styles/Navbar.css';

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  const handleLinkClick = () => {
    setIsOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="nav-logo">
          <a href="#home">AB</a>
        </div>
        <div className={`nav-menu ${isOpen ? 'active' : ''}`}>
          <a href="#home" className="nav-link" onClick={handleLinkClick}>Home</a>
          <a href="#about" className="nav-link" onClick={handleLinkClick}>About</a>
          <a href="#skills" className="nav-link" onClick={handleLinkClick}>Skills</a>
          <a href="#projects" className="nav-link" onClick={handleLinkClick}>Projects</a>
          <a href="#contact" className="nav-link" onClick={handleLinkClick}>Contact</a>
        </div>
        <div className={`hamburger ${isOpen ? 'active' : ''}`} onClick={toggleMenu}>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;