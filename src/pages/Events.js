import React from 'react';

const events = [
  { day: '15', mon: 'Mar', year: '2025', title: 'Inter-House Sports Competition', desc: 'Annual inter-house sports competition bringing together all four houses. Students compete in track, field, and team sports. Parents and guardians are warmly invited.', location: 'Sports Field', category: 'Sports' },
  { day: '05', mon: 'Apr', year: '2025', title: 'Parent-Teacher Forum', desc: 'Quarterly parent-teacher meeting to discuss student progress, school updates, and upcoming academic activities for the term.', location: 'School Hall', category: 'Academic' },
  { day: '20', mon: 'May', year: '2025', title: 'Science & Technology Fair', desc: 'Students showcase science projects and innovations. Members of the public are invited to be inspired by the next generation of scientists and engineers.', location: 'Lab Block', category: 'Academic' },
  { day: '10', mon: 'Jun', year: '2025', title: 'End of Term Cultural Day', desc: 'A colourful celebration of Nigeria\'s rich cultural heritage through food, music, dance, and traditional attire from all 36 states.', location: 'School Compound', category: 'Cultural' },
  { day: '22', mon: 'Jul', year: '2025', title: 'SS3 Valedictory Service', desc: 'A special graduation ceremony to celebrate and send off the final-year students as they embark on the next chapter of their lives.', location: 'School Auditorium', category: 'Ceremony' },
  { day: '08', mon: 'Sep', year: '2025', title: 'New Academic Session Begins', desc: 'The 2025/2026 academic session kicks off. New students are welcomed at a special orientation programme. Resumption time: 7:30am.', location: 'All Classrooms', category: 'Academic' },
];

const categoryColors = {
  Sports: { bg: '#eff6ff', color: '#1d4ed8' },
  Academic: { bg: '#f0fdf4', color: '#16a34a' },
  Cultural: { bg: '#fffbeb', color: '#d97706' },
  Ceremony: { bg: '#fdf4ff', color: '#7c3aed' },
};

export default function Events() {
  return (
    <>
      <div className="page-hero">
        <span className="badge" style={{ marginBottom: '16px', background: 'rgba(245,158,11,.15)', color: '#fcd34d', border: '1px solid rgba(245,158,11,.25)' }}>
          School Life
        </span>
        <h1>Events & Activities</h1>
        <p>Stay updated with all the exciting happenings at Greenfield Academy.</p>
      </div>

      <section className="section">
        <div className="container">
          <div className="events-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))' }}>
            {events.map(e => (
              <div className="card event-card" key={e.title}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                  <div className="event-date-badge">
                    <div className="event-date-day">{e.day}</div>
                    <div className="event-date-mon">{e.mon} {e.year}</div>
                  </div>
                  <span style={{
                    fontSize: '11px', fontWeight: '600', padding: '4px 10px', borderRadius: '20px',
                    background: categoryColors[e.category]?.bg,
                    color: categoryColors[e.category]?.color
                  }}>
                    {e.category}
                  </span>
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
    </>
  );
}
