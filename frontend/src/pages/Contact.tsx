import { useState } from 'react';
import { submitContact } from '../api/jobs';

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      await submitContact(form);
      setSuccess('Your message has been sent! We will get back to you within 24 hours.');
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch {
      setError('Failed to send message. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <div style={{ background: 'var(--secondary)', color: '#fff', padding: '3rem 0', textAlign: 'center' }}>
        <div className="container">
          <h1 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '0.5rem' }}>Contact Us</h1>
          <p style={{ color: '#94a3b8' }}>We'd love to hear from you. Send us a message!</p>
        </div>
      </div>

      <div className="section">
        <div className="container">
          <div className="contact-grid">
            <div className="contact-info">
              <h2>Get in Touch</h2>
              <p>Have questions about job listings, partnerships, or anything else? We're here to help.</p>
              {[
                { icon: '📍', title: 'Our Office', detail: '123 Business Ave, New York, NY 10001' },
                { icon: '📧', title: 'Email Us', detail: 'hello@jobportal.com' },
                { icon: '📞', title: 'Call Us', detail: '+1 (555) 123-4567' },
                { icon: '🕐', title: 'Working Hours', detail: 'Mon–Fri, 9am – 6pm EST' },
              ].map(({ icon, title, detail }) => (
                <div key={title} className="contact-item">
                  <div className="icon">{icon}</div>
                  <div>
                    <h4>{title}</h4>
                    <p>{detail}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="card" style={{ padding: '2rem' }}>
              <h3 style={{ fontWeight: 700, marginBottom: '1.5rem' }}>Send a Message</h3>
              {success && <div className="alert alert-success">{success}</div>}
              {error && <div className="alert alert-error">{error}</div>}
              <form onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="form-group">
                    <label>Your Name *</label>
                    <input className="form-control" required value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })} />
                  </div>
                  <div className="form-group">
                    <label>Email Address *</label>
                    <input className="form-control" type="email" required value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })} />
                  </div>
                  <div className="form-group form-group-full">
                    <label>Subject *</label>
                    <input className="form-control" required value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })} />
                  </div>
                  <div className="form-group form-group-full">
                    <label>Message *</label>
                    <textarea className="form-control" rows={6} required value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })} />
                  </div>
                </div>
                <button type="submit" className="btn btn-primary" disabled={submitting} style={{ marginTop: '1rem' }}>
                  {submitting ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Contact;
