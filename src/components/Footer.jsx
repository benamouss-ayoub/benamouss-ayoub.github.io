import React from 'react';
import '../styles/Footer.css';

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>Ayoub Benamouss</h3>
            <p>Development Student | Cybersecurity Enthusiast</p>
          </div>
          <div className="footer-section">
            <h3>Languages</h3>
            <p>Arabic (Darija) • French • English</p>
          </div>
          <div className="footer-section">
            <h3>Connect</h3>
            <div className="footer-links">
              <a href="https://github.com/benamouss-ayoub">GitHub</a>
              <a href="https://www.linkedin.com/in/ayoub-benamouss-3891a9370?utm_source=share_via&utm_content=profile&utm_medium=member_android">LinkedIn</a>
              <a href="#">X</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; {year} Benamouss Ayoub. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;