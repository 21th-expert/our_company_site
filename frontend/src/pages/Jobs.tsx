import { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { fetchJobs, fetchCategories } from '../api/jobs';
import type { Job } from '../types';
import JobCard from '../components/JobCard';

const JOB_TYPES = ['Full-time', 'Part-time', 'Contract', 'Remote', 'Internship'];

const Jobs = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [jobs, setJobs] = useState<Job[]>([]);
  const [total, setTotal] = useState(0);
  const [categories, setCategories] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const limit = 9;

  const [filters, setFilters] = useState({
    search: searchParams.get('search') || '',
    category: searchParams.get('category') || '',
    type: searchParams.get('type') || '',
    location: '',
  });

  const loadJobs = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await fetchJobs({ ...filters, page, limit });
      setJobs(data.jobs);
      setTotal(data.total);
    } catch {
      setJobs([]);
    } finally {
      setLoading(false);
    }
  }, [filters, page]);

  useEffect(() => { loadJobs(); }, [loadJobs]);
  useEffect(() => { fetchCategories().then(({ data }) => setCategories(data)).catch(() => {}); }, []);

  const handleFilter = (e: React.FormEvent) => {
    e.preventDefault();
    setPage(1);
    setSearchParams({ ...filters });
    loadJobs();
  };

  const totalPages = Math.ceil(total / limit);

  return (
    <div className="section">
      <div className="container">
        <div className="section-header">
          <h2>Find Your Perfect Job</h2>
          <p>{total} jobs available</p>
        </div>

        {/* Filters */}
        <div className="filters-bar">
          <form onSubmit={handleFilter}>
            <div className="form-group">
              <label>Search</label>
              <input className="form-control" placeholder="Title, keyword..." value={filters.search}
                onChange={(e) => setFilters({ ...filters, search: e.target.value })} />
            </div>
            <div className="form-group">
              <label>Category</label>
              <select className="form-control" value={filters.category}
                onChange={(e) => setFilters({ ...filters, category: e.target.value })}>
                <option value="">All Categories</option>
                {categories.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label>Job Type</label>
              <select className="form-control" value={filters.type}
                onChange={(e) => setFilters({ ...filters, type: e.target.value })}>
                <option value="">All Types</option>
                {JOB_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label>Location</label>
              <input className="form-control" placeholder="City or country..." value={filters.location}
                onChange={(e) => setFilters({ ...filters, location: e.target.value })} />
            </div>
            <button type="submit" className="btn btn-primary">Search</button>
            <button type="button" className="btn btn-outline" onClick={() => {
              setFilters({ search: '', category: '', type: '', location: '' });
              setPage(1);
            }}>Clear</button>
          </form>
        </div>

        {/* Results */}
        {loading ? (
          <div className="spinner" />
        ) : jobs.length > 0 ? (
          <>
            <div className="jobs-grid">
              {jobs.map((job) => <JobCard key={job.id} job={job} />)}
            </div>
            {totalPages > 1 && (
              <div className="pagination">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                  <button key={p} className={`page-btn ${p === page ? 'active' : ''}`} onClick={() => setPage(p)}>{p}</button>
                ))}
              </div>
            )}
          </>
        ) : (
          <div className="empty-state">
            <div className="icon">🔍</div>
            <h3>No jobs found</h3>
            <p>Try adjusting your search filters</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Jobs;
