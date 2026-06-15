import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/events', label: 'Events' },
  { to: '/admissions', label: 'Admissions' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <nav className="navbar">
        <div className="navbar-inner">
          <Link to="/" className="navbar-brand">
            <div className="logo-icon">🎓</div>
            God's Choice Academy
          </Link>

          <div className="navbar-links">
            {links.map(l => (
              <Link key={l.to} to={l.to} className={pathname === l.to ? 'active' : ''}>
                {l.label}
              </Link>
            ))}
          </div>

          <div className="navbar-cta">
            <Link to="/admissions" className="btn btn-gold" style={{ padding: '9px 20px', fontSize: '13px' }}>
              Apply Now
            </Link>
          </div>

          <button className="hamburger" onClick={() => setMenuOpen(o => !o)} aria-label="Menu">
            <span /><span /><span />
          </button>
        </div>
      </nav>

      <div className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
        {links.map(l => (
          <Link key={l.to} to={l.to} onClick={() => setMenuOpen(false)}
            className={pathname === l.to ? 'active' : ''}>
            {l.label}
          </Link>
        ))}
        <Link to="/admissions" className="btn btn-gold" style={{ marginTop: '12px', justifyContent: 'center' }}
          onClick={() => setMenuOpen(false)}>
          Apply Now
        </Link>
      </div>
    </>
  );
}
