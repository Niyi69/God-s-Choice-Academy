import React from 'react';
import { Link } from 'react-router-dom';

const teachers = [
  { name: 'Mr. Adebayo Okafor', subject: 'Mathematics', qual: 'B.Sc Mathematics, PGDE', color: '#1d4ed8' },
  { name: 'Mrs. Ngozi Eze', subject: 'English Language', qual: 'B.A English, M.A Linguistics', color: '#16a34a' },
  { name: 'Mr. Emeka Chukwu', subject: 'Physics', qual: 'B.Sc Physics, PGDE', color: '#7c3aed' },
  { name: 'Mrs. Fatima Bello', subject: 'Biology', qual: 'B.Sc Biology, M.Sc Ecology', color: '#d97706' },
  { name: 'Mr. Tunde Adeleke', subject: 'Chemistry', qual: 'B.Sc Chemistry, PGDE', color: '#dc2626' },
  { name: 'Mrs. Amaka Obi', subject: 'Literature', qual: 'B.A Literature, M.A Creative Writing', color: '#0891b2' },
];

const values = [
  { title: '🎯 Mission', text: 'To provide quality education that develops academic, moral, and social excellence in every student.' },
  { title: '🔭 Vision', text: 'To be the leading model of educational excellence producing the next generation of global leaders.' },
  { title: '⚖️ Integrity', text: 'We uphold honesty, fairness, and transparency in everything we do as an institution.' },
  { title: '🤝 Community', text: 'Strong bonds between students, parents, teachers, and the wider community are at our core.' },
];

export default function About() {
  return (
    <>
      <div className="page-hero">
        <span className="badge" style={{ marginBottom: '16px', background: 'rgba(245,158,11,.15)', color: '#fcd34d', border: '1px solid rgba(245,158,11,.25)' }}>
          Our Story
        </span>
        <h1>About God's ChoiceAcademy</h1>
        <p>Learn about our history, mission, and the dedicated team behind our success.</p>
      </div>

      {/* ABOUT SECTION */}
      <section className="section">
        <div className="container">
          <div className="about-grid">
            <div className="about-text">
              <span className="badge" style={{ marginBottom: '14px' }}>Founded 2016</span>
              <h2>Building Excellence for Over Two Decades</h2>
              <p>God's Choice Academy was founded with a singular vision: to create a learning environment where every student can discover their potential and thrive. Over 24 years, we have grown from a small school into one of the most respected educational institutions in the region.</p>
              <p>We believe education is not just about passing exams — it is about developing well-rounded individuals who are confident, morally sound, and ready to face the challenges of the modern world with skill and integrity.</p>
              <div style={{ marginTop: '28px' }}>
                <Link to="/admissions" className="btn btn-primary">Apply for Admission</Link>
              </div>
            </div>
            <div>
              <div className="values-grid">
                {values.map(v => (
                  <div className="value-item" key={v.title}>
                    <h4>{v.title}</h4>
                    <p>{v.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="stats-band">
        <div className="container">
          <div className="stats-band-grid">
            {[['1,200+','Students'],['80+','Teachers'],['24','Years'],['98%','Pass Rate']].map(([n,l]) => (
              <div key={l} style={{ textAlign: 'center' }}>
                <div className="stats-band-num">{n}</div>
                <div className="stats-band-label">{l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TEACHERS */}
      <section className="section" style={{ background: 'var(--gray-50)' }}>
        <div className="container">
          <div className="text-center">
            <span className="badge" style={{ marginBottom: '14px' }}>Our Team</span>
            <h2 className="section-title">Meet Our <span>Teachers</span></h2>
            <p className="section-sub">Experienced, passionate educators dedicated to your child's success and growth.</p>
          </div>
          <div className="teachers-grid">
            {teachers.map(t => (
              <div className="card teacher-card" key={t.name}>
                <div className="teacher-avatar" style={{ background: t.color }}>
                  {t.name.split(' ').slice(1).map(w => w[0]).join('').slice(0,2)}
                </div>
                <h3>{t.name}</h3>
                <div className="subject">{t.subject}</div>
                <div className="qualification">{t.qual}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
