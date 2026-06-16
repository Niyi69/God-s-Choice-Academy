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
              God's Choice Academy
            </div>
            <p>Nurturing excellence, building character, and shaping the leaders of tomorrow since 2016.</p>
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
            <p>Nursery</p>
            <p>Primary</p>
            <p>Junior Secondary</p>
          </div>

          <div className="footer-col">
            <h4>Contact</h4>
            <p>📍 10 Champion Estate, Asese, Ogun state, Nigeria</p>
            <p>📞 +234 803 514 7440</p>
            <p>✉️ info@godschoiceacademy.com</p>
            <p>🕐 Mon–Fri: 4:00pm – 6:00pm</p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} God's Choice Academy. All rights reserved.</p>
          <p>Built by Omoniyi Emmanuel</p>
        </div>
      </div>
    </footer>
  );
}
