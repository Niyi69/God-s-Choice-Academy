import React, { useState } from 'react';

const info = [
  { icon: '📍', bg: '#fee2e2', title: 'Address', text: '123 Education Road, Victoria Island, Lagos, Nigeria' },
  { icon: '📞', bg: '#dcfce7', title: 'Phone', text: '+234 801 234 5678\n+234 802 345 6789' },
  { icon: '✉️', bg: '#eff6ff', title: 'Email', text: 'info@greenfieldacademy.com\nadmissions@greenfieldacademy.com' },
  { icon: '🕐', bg: '#fffbeb', title: 'Office Hours', text: 'Monday – Friday: 7:30am – 4:00pm\nSaturday: 9:00am – 12:00pm' },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = e => {
    e.preventDefault();
    setSent(true);
    setForm({ name: '', email: '', subject: '', message: '' });
    setTimeout(() => setSent(false), 5000);
  };

  return (
    <>
      <div className="page-hero">
        <span className="badge" style={{ marginBottom: '16px', background: 'rgba(245,158,11,.15)', color: '#fcd34d', border: '1px solid rgba(245,158,11,.25)' }}>
          Reach Out
        </span>
        <h1>Contact Us</h1>
        <p>We'd love to hear from you. Our team is always happy to help.</p>
      </div>

      <section className="section">
        <div className="container">
          <div className="contact-grid">
            {/* INFO */}
            <div>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '22px', marginBottom: '28px', color: 'var(--navy)' }}>
                Get in Touch
              </h3>
              {info.map(i => (
                <div className="contact-info-item" key={i.title}>
                  <div className="contact-icon" style={{ background: i.bg }}>{i.icon}</div>
                  <div>
                    <h4>{i.title}</h4>
                    <p style={{ whiteSpace: 'pre-line' }}>{i.text}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* FORM */}
            <div className="form-card">
              <h3>Send Us a Message</h3>
              {sent && (
                <div className="success-msg">
                  <span>✅</span> Your message has been sent! We'll get back to you within 24 hours.
                </div>
              )}
              <form onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="form-group">
                    <label>Your Name *</label>
                    <input name="name" value={form.name} onChange={handleChange}
                      placeholder="John Doe" required />
                  </div>
                  <div className="form-group">
                    <label>Email Address *</label>
                    <input type="email" name="email" value={form.email} onChange={handleChange}
                      placeholder="john@example.com" required />
                  </div>
                </div>
                <div className="form-group">
                  <label>Subject *</label>
                  <input name="subject" value={form.subject} onChange={handleChange}
                    placeholder="e.g. Admission Enquiry" required />
                </div>
                <div className="form-group">
                  <label>Message *</label>
                  <textarea name="message" value={form.message} onChange={handleChange}
                    placeholder="Write your message here..." required />
                </div>
                <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                  <i className="fas fa-paper-plane"></i> Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
