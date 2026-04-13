import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchJobs, fetchCategories } from '../api/jobs';
import type { Job } from '../types';
import JobCard from '../components/JobCard';

const CATEGORIES = [
  { name: 'Technology', icon: '💻' },
  { name: 'Marketing', icon: '📣' },
  { name: 'Design', icon: '🎨' },
  { name: 'Finance', icon: '💰' },
  { name: 'Healthcare', icon: '🏥' },
  { name: 'Education', icon: '📚' },
  { name: 'Engineering', icon: '⚙️' },
  { name: 'Sales', icon: '📈' },
];

const Home = () => {
  const [search, setSearch] = useState('');
  const [featuredJobs, setFeaturedJobs] = useState<Job[]>([]);
  const [totalJobs, setTotalJobs] = useState(0);
  const [categories, setCategories] = useState<string[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchJobs({ limit: 6 }).then(({ data }) => {
      setFeaturedJobs(data.jobs);
      setTotalJobs(data.total);
    }).catch(() => {});
    fetchCategories().then(({ data }) => setCategories(data)).catch(() => {});
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(`/jobs?search=${encodeURIComponent(search)}`);
  };

  return (
    <>
      {/* Hero */}
      <section className="hero">
        <div className="container">
          <h1>Find Your <span>Dream Job</span> Today</h1>
          <p>Discover thousands of job opportunities from top companies around the world.</p>
          <form className="hero-search" onSubmit={handleSearch}>
            <input
              type="text"
              placeholder="Job title, keyword, or company..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <button type="submit" className="btn btn-accent">Search Jobs</button>
          </form>
          <div className="hero-stats">
            <div className="hero-stat"><strong>{totalJobs}+</strong><span>Jobs Available</span></div>
            <div className="hero-stat"><strong>{categories.length || 8}+</strong><span>Categories</span></div>
            <div className="hero-stat"><strong>500+</strong><span>Companies</span></div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="section" style={{ background: '#fff' }}>
        <div className="container">
          <div className="section-header">
            <h2>Browse by Category</h2>
            <p>Explore jobs across popular industries</p>
          </div>
          <div className="categories-grid">
            {CATEGORIES.map((cat) => (
              <div key={cat.name} className="category-card" onClick={() => navigate(`/jobs?category=${cat.name}`)}>
                <div className="icon">{cat.icon}</div>
                <h3>{cat.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Jobs */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2>Latest Job Openings</h2>
            <p>Fresh opportunities added daily</p>
          </div>
          {featuredJobs.length > 0 ? (
            <>
              <div className="jobs-grid">
                {featuredJobs.map((job) => <JobCard key={job.id} job={job} />)}
              </div>
              <div style={{ textAlign: 'center', marginTop: '2rem' }}>
                <button className="btn btn-outline" onClick={() => navigate('/jobs')}>View All Jobs</button>
              </div>
            </>
          ) : (
            <div className="empty-state">
              <div className="icon">💼</div>
              <h3>No jobs yet</h3>
              <p>Check back soon for new opportunities!</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Banner */}
      <section style={{ background: 'var(--primary)', padding: '4rem 0', textAlign: 'center', color: '#fff' }}>
        <div className="container">
          <h2 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '1rem' }}>Ready to Find Your Next Role?</h2>
          <p style={{ color: '#bfdbfe', marginBottom: '2rem', fontSize: '1.1rem' }}>
            Join thousands of professionals who found their dream jobs through JobPortal.
          </p>
          <button className="btn btn-accent" onClick={() => navigate('/jobs')}>Browse All Jobs</button>
        </div>
      </section>
    </>
  );
};

export default Home;
