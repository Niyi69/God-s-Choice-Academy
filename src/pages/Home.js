import React from 'react';
import { Link } from 'react-router-dom';

const features = [
  { icon: '📚', color: '#eff6ff', title: 'Strong Academics', desc: 'Rigorous curriculum designed to prepare students for university and professional life with a focus on critical thinking.' },
  { icon: '⚽', color: '#f0fdf4', title: 'Sports & Activities', desc: 'Comprehensive sports programme and over 20 clubs that develop talent, teamwork, and leadership in every student.' },
  { icon: '🔬', color: '#fefce8', title: 'Science & Technology', desc: 'Fully equipped labs and computer suites ensure our students stay ahead in science, tech, and digital literacy.' },
  { icon: '🛡️', color: '#fff7ed', title: 'Safe Environment', desc: 'Secure, nurturing campus where every student feels protected, valued, and empowered to reach their potential.' },
];

const events = [
  { day: '15', mon: 'Mar', title: 'Inter-House Sports', desc: 'Annual sports competition bringing together all four houses in a day of athletic excellence and school spirit.', location: 'Sports Field' },
  { day: '05', mon: 'Apr', title: 'Parent-Teacher Forum', desc: 'Quarterly meeting for parents and teachers to discuss student progress, school updates, and the academic calendar.', location: 'School Hall' },
  { day: '20', mon: 'May', title: 'Science & Tech Fair', desc: 'Students showcase inventions and science projects. Open to the public — come and be inspired by the next generation.', location: 'Lab Block' },
];

const stats = [
  { num: '1,200+', label: 'Active Students' },
  { num: '80+', label: 'Qualified Teachers' },
  { num: '24', label: 'Years of Excellence' },
  { num: '98%', label: 'Exam Pass Rate' },
];

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <div className="hero-eyebrow">
              <span>★</span> Welcome to Greenfield Academy
            </div>
            <h1>
              Shaping Future<br />
              <em>Leaders</em> of<br />
              Tomorrow
            </h1>
            <p className="hero-desc">
              A world-class secondary school committed to academic excellence,
              moral values, and holistic development for every student.
            </p>
            <div className="hero-actions">
              <Link to="/admissions" className="btn btn-gold">Apply for Admission</Link>
              <Link to="/about" className="btn btn-outline">Learn More</Link>
            </div>

            <div className="hero-stats">
              {stats.slice(0,3).map(s => (
                <div key={s.label}>
                  <div className="hero-stat-num">{s.num.replace('+','')}<span>+</span></div>
                  <div className="hero-stat-label">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="section" style={{ background: 'var(--gray-50)' }}>
        <div className="container">
          <div className="text-center">
            <div className="section-eyebrow">
              <span className="badge">Why Choose Us</span>
            </div>
            <h2 className="section-title">Everything Your Child<br /><span>Needs to Thrive</span></h2>
            <p className="section-sub">We go beyond textbooks — developing well-rounded students ready for the demands of higher education and life.</p>
          </div>
          <div className="features-grid">
            {features.map(f => (
              <div className="card feature-card" key={f.title}>
                <div className="feature-icon" style={{ background: f.color }}>{f.icon}</div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STATS BAND */}
      <section className="stats-band">
        <div className="container">
          <div className="stats-band-grid">
            {stats.map(s => (
              <div key={s.label}>
                <div className="stats-band-num">{s.num}</div>
                <div className="stats-band-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EVENTS */}
      <section className="section">
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '16px', marginBottom: '8px' }}>
            <div>
              <span className="badge" style={{ marginBottom: '14px' }}>School Life</span>
              <h2 className="section-title" style={{ marginBottom: '6px' }}>Upcoming <span>Events</span></h2>
              <p className="section-sub">Stay connected with all the happenings at Greenfield.</p>
            </div>
            <Link to="/events" className="btn btn-ghost">View All Events</Link>
          </div>
          <div className="events-grid">
            {events.map(e => (
              <div className="card event-card" key={e.title}>
                <div className="event-date-badge">
                  <div className="event-date-day">{e.day}</div>
                  <div className="event-date-mon">{e.mon}</div>
                </div>
                <h3>{e.title}</h3>
                <p>{e.desc}</p>
                <div className="event-meta">
                  <i className="fas fa-map-marker-alt" style={{ color: 'var(--red)', fontSize: '12px' }}></i>
                  {e.location}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-banner">
        <div className="container">
          <h2>Ready to Join Greenfield Academy?</h2>
          <p>Admissions are open for the 2024/2025 academic session. Secure your child's future today.</p>
          <Link to="/admissions" className="btn btn-gold" style={{ fontSize: '15px', padding: '14px 36px' }}>
            Start Application
          </Link>
        </div>
      </section>
    </>
  );
}
