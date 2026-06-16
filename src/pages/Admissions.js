import React, { useState } from 'react';

const steps = [
  { num: '01', title: 'Fill Application Form', desc: 'Complete the online application form with your child\'s personal and academic details.' },
  { num: '02', title: 'Submit Documents', desc: 'Upload required documents: birth certificate, last school result, and passport photograph.' },
  { num: '03', title: 'Entrance Examination', desc: 'Shortlisted candidates sit a written entrance exam in English, Mathematics, and General Knowledge.' },
  { num: '04', title: 'Receive Offer Letter', desc: 'Successful candidates receive an offer letter with details on acceptance fees and resumption date.' },
];

const requirements = [
  'Birth certificate or age declaration',
  'Last school report card / transcript',
  '4 recent passport photographs',
  'Letter of good conduct from previous school',
  'Photocopy of parent/guardian ID card',
];

export default function Admissions() {
  const [form, setForm] = useState({
    student_name: '', dob: '', gender: '', class_applying: '',
    parent_name: '', parent_phone: '', parent_email: '', prev_school: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = e => {
    e.preventDefault();
    setSubmitted(true);
    setForm({ student_name: '', dob: '', gender: '', class_applying: '', parent_name: '', parent_phone: '', parent_email: '', prev_school: '' });
  };

  return (
    <>
      <div className="page-hero">
        <span className="badge" style={{ marginBottom: '16px', background: 'rgba(245,158,11,.15)', color: '#fcd34d', border: '1px solid rgba(245,158,11,.25)' }}>
          2024/2025 Session
        </span>
        <h1>Admissions</h1>
        <p>Join God's Choice Academy and give your child the best start in life.</p>
      </div>

      {/* PROCESS */}
      <section className="section" style={{ background: 'var(--gray-50)' }}>
        <div className="container">
          <div className="text-center">
            <span className="badge" style={{ marginBottom: '14px' }}>How to Apply</span>
            <h2 className="section-title">Admission <span>Process</span></h2>
            <p className="section-sub">Follow these four simple steps to complete your child's application.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '24px', marginTop: '48px' }}>
            {steps.map(s => (
              <div className="card" key={s.num} style={{ padding: '28px' }}>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '36px', fontWeight: '800', color: 'var(--gray-200)', lineHeight: '1', marginBottom: '16px' }}>
                  {s.num}
                </div>
                <h3 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '10px', color: 'var(--navy)' }}>{s.title}</h3>
                <p style={{ fontSize: '14px', color: 'var(--gray-600)', lineHeight: '1.7' }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FORM + REQUIREMENTS */}
      <section className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.8fr', gap: '48px', alignItems: 'start' }}>

            {/* REQUIREMENTS */}
            <div>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '22px', marginBottom: '20px' }}>Requirements</h3>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '32px' }}>
                {requirements.map(r => (
                  <li key={r} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '14px', color: 'var(--gray-600)' }}>
                    <span style={{ color: 'var(--green)', fontWeight: '700', flexShrink: 0 }}>✓</span>
                    {r}
                  </li>
                ))}
              </ul>
              {/* <div style={{ background: 'var(--gray-50)', borderRadius: 'var(--radius)', padding: '20px', border: '1px solid var(--gray-200)' }}>
                <h4 style={{ fontSize: '14px', fontWeight: '700', marginBottom: '8px' }}>📅 Important Dates</h4>
                <p style={{ fontSize: '13px', color: 'var(--gray-600)', lineHeight: '1.8' }}>
                  Application opens: <strong>Jan 15, 2025</strong><br />
                  Application deadline: <strong>Mar 31, 2025</strong><br />
                  Entrance exam: <strong>Apr 12, 2025</strong><br />
                  Results: <strong>Apr 19, 2025</strong><br />
                  Resumption: <strong>Sep 8, 2025</strong>
                </p>
              </div>
            </div> */}

            {/* FORM */}
            <div className="form-card">
              <h3>Application Form</h3>
              {submitted ? (
                <div style={{ textAlign: 'center', padding: '32px 0' }}>
                  <div style={{ fontSize: '48px', marginBottom: '16px' }}>🎉</div>
                  <h4 style={{ fontSize: '18px', marginBottom: '8px' }}>Application Submitted!</h4>
                  <p style={{ color: 'var(--gray-600)', fontSize: '14px' }}>
                    Thank you! We will contact you within 3 working days regarding the next steps.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div style={{ background: 'var(--gray-50)', borderRadius: 'var(--radius-sm)', padding: '12px 16px', marginBottom: '20px', fontSize: '13px', color: 'var(--gray-600)', borderLeft: '4px solid var(--blue)' }}>
                    <strong>Student Information</strong>
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label>Student Full Name *</label>
                      <input name="student_name" value={form.student_name} onChange={handleChange} placeholder="e.g. Chidi Nwosu" required />
                    </div>
                    <div className="form-group">
                      <label>Date of Birth *</label>
                      <input type="date" name="dob" value={form.dob} onChange={handleChange} required />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label>Gender *</label>
                      <select name="gender" value={form.gender} onChange={handleChange} required>
                        <option value="">-- Select --</option>
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>Class Applying For *</label>
                      <select name="class_applying" value={form.class_applying} onChange={handleChange} required>
                        <option value="">-- Select Class --</option>
                        {['KG','NUR','PRI 1-3','PRI 4-6','JSS1','JSS2','JSS3'].map(c => <option key={c} value={c}>{c}</option>)}
                      </select>
                    </div>
                  </div>
                  <div style={{ background: 'var(--gray-50)', borderRadius: 'var(--radius-sm)', padding: '12px 16px', margin: '4px 0 20px', fontSize: '13px', color: 'var(--gray-600)', borderLeft: '4px solid var(--gold)' }}>
                    <strong>Parent / Guardian Information</strong>
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label>Parent/Guardian Name *</label>
                      <input name="parent_name" value={form.parent_name} onChange={handleChange} placeholder="Full name" required />
                    </div>
                    <div className="form-group">
                      <label>Phone Number *</label>
                      <input name="parent_phone" value={form.parent_phone} onChange={handleChange} placeholder="+234 800 000 0000" required />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label>Email Address *</label>
                      <input type="email" name="parent_email" value={form.parent_email} onChange={handleChange} placeholder="parent@email.com" required />
                    </div>
                    <div className="form-group">
                      <label>Previous School</label>
                      <input name="prev_school" value={form.prev_school} onChange={handleChange} placeholder="School name" />
                    </div>
                  </div>
                  <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: '8px' }}>
                    Submit Application
                  </button>
                </form>
              )}
            </div>
          </div>
          </div>
        </div>
      </section>
    </>
  );
}
