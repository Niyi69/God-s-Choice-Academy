import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="footer-brand">
              <div className="logo-icon" style={{ background: '#f59e0b', borderRadius: '10px', width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '16px' }}>🎓</div>
              Greenfield Academy
            </div>
            <p>Nurturing excellence, building character, and shaping the leaders of tomorrow since 2000.</p>
          </div>

          <div className="footer-col">
            <h4>Quick Links</h4>
            <Link to="/">Home</Link>
            <Link to="/about">About Us</Link>
            <Link to="/events">Events</Link>
            <Link to="/admissions">Admissions</Link>
            <Link to="/contact">Contact</Link>
          </div>

          <div className="footer-col">
            <h4>Academics</h4>
            <p>Junior Secondary</p>
            <p>Senior Secondary</p>
            <p>Science Department</p>
            <p>Arts & Humanities</p>
            <p>Commercial Studies</p>
          </div>

          <div className="footer-col">
            <h4>Contact</h4>
            <p>📍 123 Education Road, Lagos, Nigeria</p>
            <p>📞 +234 801 234 5678</p>
            <p>✉️ info@greenfieldacademy.com</p>
            <p>🕐 Mon–Fri: 7:30am – 4:00pm</p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Greenfield Academy. All rights reserved.</p>
          <p>Built with React</p>
        </div>
      </div>
    </footer>
  );
}
