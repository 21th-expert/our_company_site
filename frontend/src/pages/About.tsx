const TEAM = [
  { name: 'Sarah Johnson', role: 'CEO & Founder', initials: 'SJ' },
  { name: 'Michael Chen', role: 'CTO', initials: 'MC' },
  { name: 'Emily Davis', role: 'Head of Talent', initials: 'ED' },
  { name: 'James Wilson', role: 'Product Manager', initials: 'JW' },
];

const VALUES = [
  { icon: '🎯', title: 'Mission-Driven', desc: 'We connect talent with opportunity to build better careers and companies.' },
  { icon: '🤝', title: 'Trust & Integrity', desc: 'Every listing is verified. Every interaction is transparent.' },
  { icon: '🚀', title: 'Innovation', desc: 'We continuously improve our platform to serve job seekers better.' },
  { icon: '🌍', title: 'Inclusivity', desc: 'We believe great talent comes from everywhere.' },
];

const About = () => (
  <>
    <div className="about-hero">
      <div className="container">
        <h1>About JobPortal</h1>
        <p style={{ color: '#94a3b8', fontSize: '1.1rem', maxWidth: 600, margin: '0 auto' }}>
          We're on a mission to make job searching simple, transparent, and effective for everyone.
        </p>
      </div>
    </div>

    {/* Story */}
    <section className="section" style={{ background: '#fff' }}>
      <div className="container">
        <div style={{ maxWidth: 800, margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '1rem' }}>Our Story</h2>
          <p style={{ color: 'var(--muted)', lineHeight: 1.9, fontSize: '1.05rem' }}>
            Founded in 2020, JobPortal was born out of frustration with outdated job boards. We set out to build
            a platform that puts job seekers first — with clean listings, easy applications, and real transparency
            around salaries and company culture. Today, we connect thousands of professionals with their dream roles every month.
          </p>
        </div>
      </div>
    </section>

    {/* Values */}
    <section className="section">
      <div className="container">
        <div className="section-header">
          <h2>Our Values</h2>
          <p>The principles that guide everything we do</p>
        </div>
        <div className="values-grid">
          {VALUES.map((v) => (
            <div key={v.title} className="card value-card">
              <div className="icon">{v.icon}</div>
              <h3>{v.title}</h3>
              <p>{v.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Team */}
    <section className="section" style={{ background: '#fff' }}>
      <div className="container">
        <div className="section-header">
          <h2>Meet the Team</h2>
          <p>The people behind JobPortal</p>
        </div>
        <div className="team-grid">
          {TEAM.map((member) => (
            <div key={member.name} className="card team-card">
              <div className="team-avatar">{member.initials}</div>
              <h3 style={{ fontWeight: 700, marginBottom: '0.25rem' }}>{member.name}</h3>
              <p style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>{member.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Stats */}
    <section style={{ background: 'var(--primary)', padding: '3rem 0', color: '#fff' }}>
      <div className="container">
        <div style={{ display: 'flex', justifyContent: 'center', gap: '4rem', flexWrap: 'wrap' }}>
          {[['10,000+', 'Jobs Posted'], ['5,000+', 'Companies'], ['50,000+', 'Job Seekers'], ['95%', 'Satisfaction Rate']].map(([num, label]) => (
            <div key={label} style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '2.2rem', fontWeight: 800, color: 'var(--accent)' }}>{num}</div>
              <div style={{ color: '#bfdbfe' }}>{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  </>
);

export default About;
