import React from 'react';
import { Twitter, Instagram, Linkedin, Github } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer" style={{ borderTop: '1px solid var(--border-color)', padding: '5rem 0 2rem 0' }}>
      <div className="container footer-grid">
        <div className="footer-brand">
          <h2 className="text-gradient">Vitesse.</h2>
          <p style={{ color: 'var(--text-secondary)', marginTop: '1rem', maxWidth: '300px', lineHeight: 1.6 }}>
            Building the next generation of digital experiences with precision, performance, and scale.
          </p>
          <div className="social-links">
            <a href="#" className="social-icon" aria-label="Twitter"><Twitter size={18} /></a>
            <a href="#" className="social-icon" aria-label="Instagram"><Instagram size={18} /></a>
            <a href="#" className="social-icon" aria-label="LinkedIn"><Linkedin size={18} /></a>
            <a href="#" className="social-icon" aria-label="GitHub"><Github size={18} /></a>
          </div>
        </div>

        <div className="footer-links-group">
          <h3>Product</h3>
          <ul>
            <li><a href="#">Features</a></li>
            <li><a href="#">Integrations</a></li>
            <li><a href="#">Pricing</a></li>
            <li><a href="#">Changelog</a></li>
          </ul>
        </div>

        <div className="footer-links-group">
          <h3>Company</h3>
          <ul>
            <li><a href="#">About Us</a></li>
            <li><a href="#">Careers</a></li>
            <li><a href="#">Blog</a></li>
            <li><a href="#">Contact</a></li>
          </ul>
        </div>
      </div>
      <div className="container footer-bottom">
        <p>&copy; {new Date().getFullYear()} Vitesse Inc. All rights reserved.</p>
        <div className="footer-legal">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
