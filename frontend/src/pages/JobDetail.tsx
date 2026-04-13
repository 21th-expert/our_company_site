import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchJobById, submitApplication } from '../api/jobs';
import type { Job } from '../types';

const JobDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [job, setJob] = useState<Job | null>(null);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');
  const [form, setForm] = useState({ full_name: '', email: '', phone: '', cover_letter: '', resume_url: '' });

  useEffect(() => {
    if (!id) return;
    fetchJobById(Number(id))
      .then(({ data }) => setJob(data))
      .catch(() => navigate('/jobs'))
      .finally(() => setLoading(false));
  }, [id, navigate]);

  const handleApply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!job) return;
    setSubmitting(true);
    setError('');
    try {
      await submitApplication({ ...form, job_id: job.id });
      setSuccess('Application submitted successfully! We will be in touch soon.');
      setShowForm(false);
      setForm({ full_name: '', email: '', phone: '', cover_letter: '', resume_url: '' });
    } catch (err: unknown) {
      const msg = (err as { response?: { data?: { message?: string } } })?.response?.data?.message;
      setError(msg || 'Failed to submit application. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <div className="spinner" />;
  if (!job) return null;

  const salary = job.salary_min && job.salary_max
    ? `$${(job.salary_min / 1000).toFixed(0)}k – $${(job.salary_max / 1000).toFixed(0)}k / year`
    : 'Not specified';

  return (
    <div className="job-detail">
      <button className="btn btn-outline btn-sm" onClick={() => navigate('/jobs')} style={{ marginBottom: '1rem' }}>
        ← Back to Jobs
      </button>

      <div className="job-detail-header">
        <h1>{job.title}</h1>
        <div className="company">{job.company}</div>
        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          <span className="badge badge-blue">{job.type}</span>
          <span className="badge badge-gray">📍 {job.location}</span>
          <span className="badge badge-gray">🏷 {job.category}</span>
        </div>
      </div>

      {success && <div className="alert alert-success">{success}</div>}
      {error && <div className="alert alert-error">{error}</div>}

      <div className="job-detail-body">
        <div className="job-detail-content card" style={{ padding: '2rem' }}>
          <h3>Job Description</h3>
          <p style={{ whiteSpace: 'pre-line' }}>{job.description}</p>
          <h3>Requirements</h3>
          <p style={{ whiteSpace: 'pre-line' }}>{job.requirements}</p>
          {job.benefits && (
            <>
              <h3>Benefits</h3>
              <p style={{ whiteSpace: 'pre-line' }}>{job.benefits}</p>
            </>
          )}
        </div>

        <div className="job-detail-sidebar">
          <div className="card">
            <div style={{ padding: '1.5rem' }}>
              <h3 style={{ marginBottom: '1rem', fontWeight: 700 }}>Job Overview</h3>
              {[
                { label: 'Salary', value: salary, icon: '💰' },
                { label: 'Job Type', value: job.type, icon: '💼' },
                { label: 'Location', value: job.location, icon: '📍' },
                { label: 'Category', value: job.category, icon: '🏷' },
                { label: 'Posted', value: new Date(job.created_at).toLocaleDateString(), icon: '📅' },
              ].map(({ label, value, icon }) => (
                <div key={label} className="sidebar-item">
                  <span style={{ fontSize: '1.2rem' }}>{icon}</span>
                  <div>
                    <div className="label">{label}</div>
                    <div className="value">{value}</div>
                  </div>
                </div>
              ))}
              <button className="btn btn-primary" style={{ width: '100%', marginTop: '1.5rem' }}
                onClick={() => setShowForm(!showForm)}>
                {showForm ? 'Cancel' : 'Apply Now'}
              </button>
            </div>
          </div>
        </div>
      </div>

      {showForm && (
        <div className="apply-form" style={{ marginTop: '2rem' }}>
          <h2>Apply for {job.title}</h2>
          <form onSubmit={handleApply}>
            <div className="form-row">
              <div className="form-group">
                <label>Full Name *</label>
                <input className="form-control" required value={form.full_name}
                  onChange={(e) => setForm({ ...form, full_name: e.target.value })} />
              </div>
              <div className="form-group">
                <label>Email *</label>
                <input className="form-control" type="email" required value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })} />
              </div>
              <div className="form-group">
                <label>Phone</label>
                <input className="form-control" value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })} />
              </div>
              <div className="form-group">
                <label>Resume URL</label>
                <input className="form-control" placeholder="https://..." value={form.resume_url}
                  onChange={(e) => setForm({ ...form, resume_url: e.target.value })} />
              </div>
              <div className="form-group form-group-full">
                <label>Cover Letter</label>
                <textarea className="form-control" rows={5} value={form.cover_letter}
                  onChange={(e) => setForm({ ...form, cover_letter: e.target.value })} />
              </div>
            </div>
            <button type="submit" className="btn btn-primary" disabled={submitting} style={{ marginTop: '1rem' }}>
              {submitting ? 'Submitting...' : 'Submit Application'}
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default JobDetail;
